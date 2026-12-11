
import sqlite3
import csv
from datetime import datetime

DATABASE_NAME = "security_history.db"


# --------------------------------------------------
# DATABASE CONNECTION
# --------------------------------------------------

def get_connection():
    connection = sqlite3.connect(DATABASE_NAME)
    connection.row_factory = sqlite3.Row
    return connection


# --------------------------------------------------
# INITIALIZE DATABASE
# --------------------------------------------------

def initialize_database():

    connection = get_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS analysis_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            message TEXT NOT NULL,
            sender TEXT,
            message_type TEXT,
            prediction TEXT,
            risk_score INTEGER,
            risk_level TEXT,
            ml_score INTEGER,
            analyzed_at TEXT
        )
    """)

    connection.commit()
    connection.close()


# --------------------------------------------------
# SAVE ANALYSIS
# --------------------------------------------------

def save_analysis(message, sender, message_type, result):

    if not message or result is None:
        return

    connection = get_connection()

    connection.execute("""
        INSERT INTO analysis_history (
            message,
            sender,
            message_type,
            prediction,
            risk_score,
            risk_level,
            ml_score,
            analyzed_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        message,
        sender,
        message_type,
        result["prediction"],
        result["score"],
        result["risk"],
        result["ml_score"],
        datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    ))

    connection.commit()
    connection.close()


# --------------------------------------------------
# DASHBOARD STATISTICS
# --------------------------------------------------

def get_dashboard_statistics():

    connection = get_connection()

    total = connection.execute("""
        SELECT COUNT(*) FROM analysis_history
    """).fetchone()[0]

    phishing = connection.execute("""
        SELECT COUNT(*) FROM analysis_history
        WHERE LOWER(prediction) LIKE '%phish%'
           OR LOWER(prediction) LIKE '%spam%'
    """).fetchone()[0]

    legitimate = connection.execute("""
        SELECT COUNT(*) FROM analysis_history
        WHERE LOWER(prediction) LIKE '%legitimate%'
           OR LOWER(prediction) LIKE '%ham%'
    """).fetchone()[0]

    high = connection.execute("""
        SELECT COUNT(*) FROM analysis_history
        WHERE risk_level = 'High Risk'
    """).fetchone()[0]

    medium = connection.execute("""
        SELECT COUNT(*) FROM analysis_history
        WHERE risk_level = 'Medium Risk'
    """).fetchone()[0]

    low = connection.execute("""
        SELECT COUNT(*) FROM analysis_history
        WHERE risk_level = 'Low Risk'
    """).fetchone()[0]

    connection.close()

    return {
        "total": total,
        "phishing": phishing,
        "legitimate": legitimate,
        "high": high,
        "medium": medium,
        "low": low
    }


# --------------------------------------------------
# GET RECENT HISTORY
# --------------------------------------------------

def get_recent_history():

    connection = get_connection()

    history = connection.execute("""
        SELECT *
        FROM analysis_history
        ORDER BY id DESC
        LIMIT 20
    """).fetchall()

    connection.close()

    return history


# --------------------------------------------------
# SEARCH AND FILTER HISTORY
# --------------------------------------------------

def search_analysis_history(search_text="", prediction="", risk_level=""):

    connection = get_connection()

    query = """
        SELECT *
        FROM analysis_history
        WHERE 1=1
    """

    parameters = []

    if search_text:
        query += """
            AND (
                message LIKE ?
                OR sender LIKE ?
            )
        """

        search_value = "%" + search_text + "%"

        parameters.extend([
            search_value,
            search_value
        ])

    if prediction:
        query += " AND prediction = ?"
        parameters.append(prediction)

    if risk_level:
        query += " AND risk_level = ?"
        parameters.append(risk_level)

    query += " ORDER BY id DESC"

    history = connection.execute(
        query,
        parameters
    ).fetchall()

    connection.close()

    return history


# --------------------------------------------------
# EXPORT HISTORY TO CSV
# --------------------------------------------------

def export_history_to_csv():

    connection = get_connection()

    history = connection.execute("""
        SELECT *
        FROM analysis_history
        ORDER BY id DESC
    """).fetchall()

    connection.close()

    filename = "security_analysis_report.csv"

    with open(filename, "w", newline="", encoding="utf-8-sig") as file:

        writer = csv.writer(file)

        writer.writerow([
            "ID",
            "Message",
            "Sender",
            "Message Type",
            "Prediction",
            "Risk Score",
            "Risk Level",
            "ML Score",
            "Analyzed At"
        ])

        for item in history:

            writer.writerow([
                item["id"],
                item["message"],
                item["sender"],
                item["message_type"],
                item["prediction"],
                item["risk_score"],
                item["risk_level"],
                item["ml_score"],
                item["analyzed_at"]
            ])

    return filename
