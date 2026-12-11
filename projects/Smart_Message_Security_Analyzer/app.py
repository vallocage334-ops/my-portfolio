
import os
import pickle
import re
from urllib.parse import urlparse

from flask import (
    Flask,
    request,
    render_template_string,
    send_file
)

from database import (
    initialize_database,
    save_analysis,
    get_dashboard_statistics,
    get_recent_history,
    search_analysis_history,
    export_history_to_csv
)


# --------------------------------------------------
# APPLICATION CONFIGURATION
# --------------------------------------------------

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "phishing_model.pkl")
VECTORIZER_PATH = os.path.join(BASE_DIR, "tfidf_vectorizer.pkl")

initialize_database()

with open(MODEL_PATH, "rb") as file:
    model = pickle.load(file)

with open(VECTORIZER_PATH, "rb") as file:
    vectorizer = pickle.load(file)


# --------------------------------------------------
# MESSAGE ANALYSIS WITH EXPLAINABLE DETECTION
# --------------------------------------------------

def analyze_message(message, sender="", message_type="SMS"):

    message_lower = message.lower()

    rule_score = 0
    reasons = []
    urls = []

    # Suspicious phrases
    suspicious_phrases = [
        "won a prize",
        "won a lottery",
        "claim your reward",
        "free gift",
        "urgent",
        "immediately",
        "account suspended",
        "verify your account",
        "click here",
        "limited time",
        "processing fee",
        "send money"
    ]

    for phrase in suspicious_phrases:
        if phrase in message_lower:
            rule_score += 10
            reasons.append(
                "Suspicious phrase detected: " + phrase
            )

    # Password and OTP detection
    password_patterns = [
        r"\bpassword\b",
        r"\botp\b",
        r"\bone.time.password\b",
        r"\bpin\b"
    ]

    protective_phrases = [
        "never share your otp",
        "do not share your otp",
        "don't share your otp",
        "never share your password",
        "do not share your password"
    ]

    if not any(
        phrase in message_lower
        for phrase in protective_phrases
    ):
        for pattern in password_patterns:
            if re.search(pattern, message_lower):
                rule_score += 20
                reasons.append(
                    "Possible request for confidential information"
                )
                break

    # URL detection
    urls = re.findall(
        r"https?://[^\s]+|www\.[^\s]+",
        message,
        flags=re.IGNORECASE
    )

    for url in urls:

        cleaned_url = url.rstrip(".,!?;:)")

        if cleaned_url.lower().startswith("www."):
            parsed_url = urlparse("http://" + cleaned_url)
        else:
            parsed_url = urlparse(cleaned_url)

        domain = parsed_url.netloc.lower()

        if any(shortener in domain for shortener in [
            "bit.ly", "tinyurl.com", "t.co", "goo.gl"
        ]):
            rule_score += 20
            reasons.append("Shortened URL detected")

        if re.match(r"^\d{1,3}(?:\.\d{1,3}){3}$", domain):
            rule_score += 20
            reasons.append(
                "IP address used as website address"
            )

        if any(word in domain for word in [
            "login", "verify", "secure", "update", "account"
        ]):
            rule_score += 10
            reasons.append("Suspicious URL wording")

        if not cleaned_url.lower().startswith("https://"):
            rule_score += 5
            reasons.append(
                "Website does not use HTTPS"
            )

    # Payment-related wording
    payment_words = [
        "processing fee",
        "pay now",
        "transfer money",
        "send money",
        "bank details",
        "credit card"
    ]

    for word in payment_words:
        if word in message_lower:
            rule_score += 10
            reasons.append(
                "Payment-related wording detected"
            )
            break

    # Sender analysis
    if sender:

        sender_lower = sender.lower()

        if "@" in sender_lower:

            domain = sender_lower.split("@")[-1]

            suspicious_domains = [
                "secure-login",
                "account-verify",
                "bank-security"
            ]

            free_email_domains = [
                "gmail.com",
                "yahoo.com",
                "outlook.com",
                "hotmail.com"
            ]

            if any(
                word in domain
                for word in suspicious_domains
            ):
                rule_score += 20
                reasons.append(
                    "Suspicious sender email domain"
                )

            if domain in free_email_domains:
                reasons.append(
                    "Sender uses a free email service"
                )

            if domain.endswith(
                (".xyz", ".top", ".click", ".loan")
            ):
                rule_score += 15
                reasons.append(
                    "Unusual sender domain extension"
                )

    # Machine learning prediction
    message_vector = vectorizer.transform([message])

    prediction = str(
        model.predict(message_vector)[0]
    ).lower()

    ml_score = 50

    if hasattr(model, "predict_proba"):

        probabilities = model.predict_proba(
            message_vector
        )[0]

        classes = [
            str(value).lower()
            for value in model.classes_
        ]

        phishing_indexes = [
            index
            for index, value in enumerate(classes)
            if "phish" in value or "spam" in value
        ]

        if phishing_indexes:

            phishing_probability = max(
                probabilities[index]
                for index in phishing_indexes
            )

            ml_score = round(
                float(phishing_probability) * 100
            )

    # Combined risk score
    rule_score = min(rule_score, 100)

    final_score = round(
        (0.60 * rule_score) + (0.40 * ml_score)
    )

    final_score = max(
        0,
        min(final_score, 100)
    )

    # Risk classification
    if final_score >= 60:
        risk = "High Risk"
        risk_explanation = (
            "The combined risk score is 60 or higher. "
            "The message contains strong warning indicators."
        )

    elif final_score >= 30:
        risk = "Medium Risk"
        risk_explanation = (
            "The combined risk score is between 30 and 59. "
            "The message contains some warning indicators "
            "and should be checked carefully."
        )

    else:
        risk = "Low Risk"
        risk_explanation = (
            "The combined risk score is below 30. "
            "Few warning indicators were detected, "
            "but this does not guarantee that the message is safe."
        )

    if not reasons:
        reasons.append(
            "No suspicious rule-based indicators detected"
        )

    # Explainable score contributions
    rule_contribution = round(
        rule_score * 0.60
    )

    ml_contribution = round(
        ml_score * 0.40
    )

    return {
        "prediction": prediction,
        "score": final_score,
        "risk": risk,
        "ml_score": ml_score,
        "rule_score": rule_score,
        "reasons": reasons,
        "risk_explanation": risk_explanation,
        "rule_contribution": rule_contribution,
        "ml_contribution": ml_contribution,
        "message_type": message_type
    }


# --------------------------------------------------
# SHARED CSS
# --------------------------------------------------

STYLE = """
<style>
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 25px;
    background: #071321;
    color: #eaf4ff;
    font-family: Arial, sans-serif;
}

.container {
    max-width: 1150px;
    margin: auto;
}

h1 {
    color: #39e6a1;
}

.subtitle {
    color: #91a9bd;
    margin-bottom: 30px;
}

.panel, .card, .section {
    background: #10263a;
    border: 1px solid #244057;
    border-radius: 12px;
    padding: 22px;
}

.section {
    margin-top: 25px;
    overflow-x: auto;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(165px, 1fr));
    gap: 16px;
}

.card h3 {
    color: #9cb5c9;
    font-size: 13px;
}

.number {
    font-size: 32px;
    font-weight: bold;
    color: #39e6a1;
}

.danger {
    color: #ff647c;
}

.warning {
    color: #ffbd59;
}

label {
    display: block;
    margin: 16px 0 8px;
    color: #39e6a1;
    font-weight: bold;
}

input, select, textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid #34536d;
    border-radius: 7px;
    background: #071321;
    color: white;
    font-size: 15px;
}

textarea {
    min-height: 140px;
}

button, .button {
    display: inline-block;
    margin-top: 18px;
    padding: 12px 20px;
    border: none;
    border-radius: 7px;
    background: #39e6a1;
    color: #071321;
    font-weight: bold;
    text-decoration: none;
    cursor: pointer;
}

button:hover, .button:hover {
    background: #20c88a;
}

table {
    width: 100%;
    min-width: 750px;
    border-collapse: collapse;
}

th, td {
    padding: 13px;
    text-align: left;
    border-bottom: 1px solid #244057;
}

th {
    color: #39e6a1;
}

td {
    color: #d5e5f2;
}

.risk-high {
    color: #ff647c;
    font-weight: bold;
}

.risk-medium {
    color: #ffbd59;
    font-weight: bold;
}

.risk-low {
    color: #39e6a1;
    font-weight: bold;
}

.charts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
    margin-top: 25px;
}

.chart-box {
    background: #10263a;
    border: 1px solid #244057;
    border-radius: 12px;
    padding: 20px;
    min-width: 0;
}

.chart-box canvas {
    max-height: 300px;
}

.filter-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 12px;
}

.explanation-box {
    background: #071c2d;
    border: 1px solid #34536d;
    border-radius: 9px;
    padding: 18px;
    margin-top: 20px;
}

.score-bar {
    width: 100%;
    height: 13px;
    background: #244057;
    border-radius: 10px;
    overflow: hidden;
    margin: 9px 0 17px;
}

.score-fill {
    height: 100%;
    border-radius: 10px;
}

.rule-fill {
    background: #39e6a1;
}

.ml-fill {
    background: #63a9ff;
}

.final-fill {
    background: #ffbd59;
}

.reason-list li {
    margin-bottom: 12px;
    line-height: 1.5;
}

.info-note {
    color: #91a9bd;
    font-size: 13px;
    line-height: 1.6;
}

@media (max-width: 600px) {
    body {
        padding: 12px;
    }
}
</style>
"""


# --------------------------------------------------
# MESSAGE ANALYZER PAGE
# --------------------------------------------------

HTML_PAGE = """
<!DOCTYPE html>
<html>
<head>
    <title>Smart Message Security Analyzer</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
""" + STYLE + """
</head>

<body>
<div class="container">

    <h1>🛡 SMART MESSAGE SECURITY</h1>

    <p class="subtitle">
        AI-POWERED PHISHING AND THREAT DETECTION SYSTEM
    </p>

    <div class="panel">

        <h2>Analyze Your Message</h2>

        <form method="POST">

            <label>Message Type</label>

            <select name="message_type">
                <option value="SMS" {% if message_type == "SMS" %}selected{% endif %}>SMS</option>
                <option value="Email" {% if message_type == "Email" %}selected{% endif %}>Email</option>
                <option value="WhatsApp" {% if message_type == "WhatsApp" %}selected{% endif %}>WhatsApp</option>
            </select>

            <label>Sender Information</label>

            <input
                type="text"
                name="sender"
                placeholder="Enter sender email or phone"
                value="{{ sender }}"
            >

            <label>Enter Message</label>

            <textarea
                name="message"
                placeholder="Paste your message here..."
                required
            >{{ message }}</textarea>

            <button type="submit">🔍 Analyze Message</button>

        </form>

    </div>

    {% if result %}

    <div class="panel" style="margin-top:25px;">

        <h2>Analysis Result</h2>

        <p>
            <strong>Prediction:</strong>
            {{ result.prediction|upper }}
        </p>

        <p>
            <strong>Risk Score:</strong>
            {{ result.score }}/100
        </p>

        <p>
            <strong>Risk Level:</strong>

            {% if result.risk == "High Risk" %}
                <span class="risk-high">{{ result.risk }}</span>
            {% elif result.risk == "Medium Risk" %}
                <span class="risk-medium">{{ result.risk }}</span>
            {% else %}
                <span class="risk-low">{{ result.risk }}</span>
            {% endif %}
        </p>

        <p>
            <strong>ML Phishing Probability:</strong>
            {{ result.ml_score }}%
        </p>

        <p>
            <strong>Rule-Based Score:</strong>
            {{ result.rule_score }}/100
        </p>

        <div class="explanation-box">

            <h3>📊 Explainable Risk Score Breakdown</h3>

            <p>
                <strong>Rule-Based Contribution:</strong>
                {{ result.rule_contribution }}/60
            </p>

            <div class="score-bar">
                <div
                    class="score-fill rule-fill"
                    style="width:{{ result.rule_contribution }}%;"
                ></div>
            </div>

            <p>
                <strong>Machine Learning Contribution:</strong>
                {{ result.ml_contribution }}/40
            </p>

            <div class="score-bar">
                <div
                    class="score-fill ml-fill"
                    style="width:{{ result.ml_contribution }}%;"
                ></div>
            </div>

            <p>
                <strong>Final Risk Score:</strong>
                {{ result.score }}/100
            </p>

            <div class="score-bar">
                <div
                    class="score-fill final-fill"
                    style="width:{{ result.score }}%;"
                ></div>
            </div>

            <p class="info-note">
                The final score combines 60% of the rule-based
                score and 40% of the machine learning score.
            </p>

        </div>

        <div class="explanation-box">

            <h3>🔎 Why Was This Message Flagged?</h3>

            <ul class="reason-list">
                {% for reason in result.reasons %}
                    <li>{{ reason }}</li>
                {% endfor %}
            </ul>

        </div>

        <div class="explanation-box">

            <h3>🧠 Risk Level Explanation</h3>

            <p>{{ result.risk_explanation }}</p>

            <p class="info-note">
                High Risk: 60–100.
                Medium Risk: 30–59.
                Low Risk: 0–29.
            </p>

        </div>

        <div class="explanation-box">

            <h3>⚠ Important Security Information</h3>

            <p class="info-note">
                The machine learning probability is an estimate
                produced by the trained model. It is not a
                guarantee that a message is malicious or safe.
                Even a low-risk message should be checked carefully
                before clicking links or sharing personal information.
            </p>

        </div>

        <p>
            Never click suspicious links or share passwords,
            OTPs, or banking information.
        </p>

    </div>

    {% endif %}

    <a href="/dashboard" class="button">
        📊 View Security Dashboard
    </a>

</div>
</body>
</html>
"""


# --------------------------------------------------
# DASHBOARD PAGE
# --------------------------------------------------

DASHBOARD_PAGE = """
<!DOCTYPE html>
<html>
<head>
    <title>Security Analytics Dashboard</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
""" + STYLE + """
</head>

<body>
<div class="container">

    <h1>🛡 SMART MESSAGE SECURITY</h1>

    <p class="subtitle">
        CYBERSECURITY THREAT DETECTION DASHBOARD
    </p>

    <div class="cards">

        <div class="card">
            <h3>TOTAL ANALYZED</h3>
            <div class="number">{{ stats.total }}</div>
        </div>

        <div class="card">
            <h3>PHISHING DETECTED</h3>
            <div class="number danger">{{ stats.phishing }}</div>
        </div>

        <div class="card">
            <h3>LEGITIMATE MESSAGES</h3>
            <div class="number">{{ stats.legitimate }}</div>
        </div>

        <div class="card">
            <h3>HIGH RISK</h3>
            <div class="number danger">{{ stats.high }}</div>
        </div>

        <div class="card">
            <h3>MEDIUM RISK</h3>
            <div class="number warning">{{ stats.medium }}</div>
        </div>

        <div class="card">
            <h3>LOW RISK</h3>
            <div class="number">{{ stats.low }}</div>
        </div>

    </div>

    <div class="charts">

        <div class="chart-box">
            <h3>Phishing vs Legitimate</h3>
            <canvas id="messageChart"></canvas>
        </div>

        <div class="chart-box">
            <h3>Risk Distribution</h3>
            <canvas id="riskChart"></canvas>
        </div>

    </div>

    <div class="section">

        <h2>🔎 Search and Filter History</h2>

        <form method="GET" action="/dashboard">

            <div class="filter-grid">

                <div>
                    <label>Search message or sender</label>
                    <input
                        type="text"
                        name="search"
                        placeholder="Search..."
                        value="{{ search }}"
                    >
                </div>

                <div>
                    <label>Prediction</label>
                    <select name="prediction">
                        <option value="">All predictions</option>
                        {% for value in predictions %}
                        <option value="{{ value }}" {% if selected_prediction == value %}selected{% endif %}>
                            {{ value }}
                        </option>
                        {% endfor %}
                    </select>
                </div>

                <div>
                    <label>Risk Level</label>
                    <select name="risk">
                        <option value="">All risk levels</option>
                        <option value="High Risk" {% if selected_risk == "High Risk" %}selected{% endif %}>High Risk</option>
                        <option value="Medium Risk" {% if selected_risk == "Medium Risk" %}selected{% endif %}>Medium Risk</option>
                        <option value="Low Risk" {% if selected_risk == "Low Risk" %}selected{% endif %}>Low Risk</option>
                    </select>
                </div>

            </div>

            <button type="submit">Search History</button>

            <a href="/dashboard" class="button">Clear Filters</a>

        </form>

    </div>

    <div class="section">

        <h2>📋 Analysis History</h2>

        <p>Showing {{ history|length }} matching records.</p>

        <table>

            <tr>
                <th>ID</th>
                <th>Message</th>
                <th>Sender</th>
                <th>Prediction</th>
                <th>Risk Score</th>
                <th>Risk Level</th>
                <th>Date</th>
            </tr>

            {% for item in history %}

            <tr>
                <td>{{ item.id }}</td>

                <td>
                    {{ item.message[:45] }}
                    {% if item.message|length > 45 %}...{% endif %}
                </td>

                <td>{{ item.sender or "Not provided" }}</td>

                <td>{{ item.prediction }}</td>

                <td>{{ item.risk_score }}/100</td>

                <td>
                    {% if item.risk_level == "High Risk" %}
                        <span class="risk-high">{{ item.risk_level }}</span>
                    {% elif item.risk_level == "Medium Risk" %}
                        <span class="risk-medium">{{ item.risk_level }}</span>
                    {% else %}
                        <span class="risk-low">{{ item.risk_level }}</span>
                    {% endif %}
                </td>

                <td>{{ item.analyzed_at }}</td>
            </tr>

            {% else %}

            <tr>
                <td colspan="7">No matching analysis records found.</td>
            </tr>

            {% endfor %}

        </table>

    </div>

    <a href="/export" class="button">
        📥 Download CSV Report
    </a>

    <a href="/" class="button">
        ← Back to Message Analyzer
    </a>

</div>

<script>
const messageChart = document.getElementById("messageChart");

new Chart(messageChart, {
    type: "pie",
    data: {
        labels: ["Phishing", "Legitimate"],
        datasets: [{
            data: [
                {{ stats.phishing }},
                {{ stats.legitimate }}
            ],
            backgroundColor: ["#ff647c", "#39e6a1"],
            borderColor: "#10263a",
            borderWidth: 3
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: "#eaf4ff"
                }
            }
        }
    }
});

const riskChart = document.getElementById("riskChart");

new Chart(riskChart, {
    type: "bar",
    data: {
        labels: ["High Risk", "Medium Risk", "Low Risk"],
        datasets: [{
            label: "Number of Messages",
            data: [
                {{ stats.high }},
                {{ stats.medium }},
                {{ stats.low }}
            ],
            backgroundColor: [
                "#ff647c",
                "#ffbd59",
                "#39e6a1"
            ],
            borderRadius: 7
        }]
    },
    options: {
        responsive: true,
        scales: {
            x: {
                ticks: {
                    color: "#eaf4ff"
                },
                grid: {
                    color: "#244057"
                }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    color: "#eaf4ff",
                    precision: 0
                },
                grid: {
                    color: "#244057"
                }
            }
        },
        plugins: {
            legend: {
                labels: {
                    color: "#eaf4ff"
                }
            }
        }
    }
});
</script>

</body>
</html>
"""


# --------------------------------------------------
# HOME ROUTE
# --------------------------------------------------

@app.route("/", methods=["GET", "POST"])
def home():

    result = None
    message = ""
    sender = ""
    message_type = "SMS"

    if request.method == "POST":

        message = request.form.get(
            "message", ""
        ).strip()

        sender = request.form.get(
            "sender", ""
        ).strip()

        message_type = request.form.get(
            "message_type", "SMS"
        )

        if message:

            result = analyze_message(
                message,
                sender,
                message_type
            )

            save_analysis(
                message,
                sender,
                message_type,
                result
            )

    return render_template_string(
        HTML_PAGE,
        result=result,
        message=message,
        sender=sender,
        message_type=message_type
    )


# --------------------------------------------------
# DASHBOARD ROUTE
# --------------------------------------------------

@app.route("/dashboard")
def dashboard():

    stats = get_dashboard_statistics()

    search = request.args.get(
        "search", ""
    ).strip()

    selected_prediction = request.args.get(
        "prediction", ""
    ).strip()

    selected_risk = request.args.get(
        "risk", ""
    ).strip()

    if search or selected_prediction or selected_risk:

        history = search_analysis_history(
            search,
            selected_prediction,
            selected_risk
        )

    else:

        history = get_recent_history()

    all_history = search_analysis_history()

    predictions = sorted({
        item["prediction"]
        for item in all_history
        if item["prediction"]
    })

    return render_template_string(
        DASHBOARD_PAGE,
        stats=stats,
        history=history,
        search=search,
        predictions=predictions,
        selected_prediction=selected_prediction,
        selected_risk=selected_risk
    )


# --------------------------------------------------
# CSV EXPORT ROUTE
# --------------------------------------------------

@app.route("/export")
def export_report():

    filename = export_history_to_csv()

    filepath = os.path.abspath(filename)

    return send_file(
        filepath,
        as_attachment=True,
        download_name="security_analysis_report.csv",
        mimetype="text/csv"
    )


# --------------------------------------------------
# RUN APPLICATION
# --------------------------------------------------

if __name__ == "__main__":
    app.run(debug=True)