
import pandas as pd
import pickle

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer

from sklearn.naive_bayes import MultinomialNB
from sklearn.linear_model import LogisticRegression
from sklearn.svm import LinearSVC
from sklearn.calibration import CalibratedClassifierCV

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report
)

# 1. Load the dataset
data = pd.read_csv("dataset.csv")

# 2. Clean the dataset
data = data.dropna(subset=["message", "label"])

data["message"] = data["message"].astype(str).str.strip()
data["label"] = data["label"].astype(str).str.strip().str.lower()

data = data[
    (data["message"] != "") &
    (data["label"] != "")
]

# Check that the required labels exist
required_labels = {"phishing", "legitimate"}

if set(data["label"].unique()) != required_labels:
    raise ValueError(
        "Dataset must contain exactly these labels: "
        "'phishing' and 'legitimate'."
    )

print("Dataset loaded successfully!")
print("--------------------------------------------")
print("Total messages:", len(data))
print("\nMessage distribution:")
print(data["label"].value_counts())

# 3. Separate messages and labels
X = data["message"]
y = data["label"]

# 4. Split dataset into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

print("\nTraining messages:", len(X_train))
print("Testing messages:", len(X_test))

# 5. Convert text into numerical features
vectorizer = TfidfVectorizer(
    lowercase=True,
    stop_words="english",
    ngram_range=(1, 2),
    max_features=5000
)

X_train_vectorized = vectorizer.fit_transform(X_train)
X_test_vectorized = vectorizer.transform(X_test)

# 6. Create three machine learning models
models = {
    "Multinomial Naive Bayes": MultinomialNB(),

    "Logistic Regression": LogisticRegression(
        max_iter=1000,
        random_state=42
    ),

    "Linear SVM": CalibratedClassifierCV(
        estimator=LinearSVC(random_state=42),
        cv=3
    )
}

# 7. Train and compare the models
results = []
trained_models = {}

print("\nMODEL COMPARISON")
print("============================================")

for model_name, model in models.items():

    print(f"\nTraining: {model_name}")

    # Train the model
    model.fit(X_train_vectorized, y_train)

    # Make predictions
    predictions = model.predict(X_test_vectorized)

    # Calculate evaluation metrics
    accuracy = accuracy_score(y_test, predictions)

    precision = precision_score(
        y_test,
        predictions,
        pos_label="phishing",
        zero_division=0
    )

    recall = recall_score(
        y_test,
        predictions,
        pos_label="phishing",
        zero_division=0
    )

    f1 = f1_score(
        y_test,
        predictions,
        pos_label="phishing",
        zero_division=0
    )

    # Store the results
    results.append({
        "Model": model_name,
        "Accuracy": round(accuracy * 100, 2),
        "Precision": round(precision * 100, 2),
        "Recall": round(recall * 100, 2),
        "F1 Score": round(f1 * 100, 2)
    })

    trained_models[model_name] = model

    print(f"Accuracy:  {accuracy * 100:.2f}%")
    print(f"Precision: {precision * 100:.2f}%")
    print(f"Recall:    {recall * 100:.2f}%")
    print(f"F1 Score:  {f1 * 100:.2f}%")

# 8. Create comparison table
results_df = pd.DataFrame(results)

results_df = results_df.sort_values(
    by=["F1 Score", "Accuracy"],
    ascending=False
).reset_index(drop=True)

print("\nFINAL MODEL COMPARISON")
print("============================================")
print(results_df.to_string(index=False))

# Save comparison results
results_df.to_csv(
    "model_comparison.csv",
    index=False
)

# 9. Select the best model
best_model_name = results_df.iloc[0]["Model"]
best_model = trained_models[best_model_name]

print("\nBEST MODEL SELECTED")
print("============================================")
print("Selected model:", best_model_name)

# Display detailed evaluation
best_predictions = best_model.predict(X_test_vectorized)

print("\nClassification Report:")
print(
    classification_report(
        y_test,
        best_predictions,
        zero_division=0
    )
)

# 10. Save the best trained model
with open("phishing_model.pkl", "wb") as file:
    pickle.dump(best_model, file)

# 11. Save the TF-IDF vectorizer
with open("tfidf_vectorizer.pkl", "wb") as file:
    pickle.dump(vectorizer, file)

# 12. Save the selected model name
with open("best_model_name.txt", "w") as file:
    file.write(best_model_name)

print("\n============================================")
print("MODEL TRAINING COMPLETED SUCCESSFULLY!")
print("============================================")
print("Best model:", best_model_name)
print("Model saved: phishing_model.pkl")
print("Vectorizer saved: tfidf_vectorizer.pkl")
print("Comparison saved: model_comparison.csv")
