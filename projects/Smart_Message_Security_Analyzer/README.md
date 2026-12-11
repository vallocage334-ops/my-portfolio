# Smart Message Security Analyzer

A Python Flask-based machine learning project that analyzes text messages and identifies potential phishing attempts.

## Features

- Detects suspicious words and phrases.
- Identifies requests for passwords, OTPs, and sensitive information.
- Checks suspicious URLs and payment-related language.
- Uses TF-IDF for text feature extraction.
- Uses a trained Linear Support Vector Machine (SVM) model.
- Combines rule-based detection with machine learning predictions.
- Assigns Low, Medium, and High risk levels.
- Provides explanations for detection results.
- Stores analysis history using SQLite.
- Displays dashboard statistics and charts.
- Supports CSV export.

## Technologies Used

- Python
- Flask
- Machine Learning
- Scikit-learn
- TF-IDF
- SQLite
- HTML, CSS, JavaScript
- Pandas

## Installation

1. Clone this repository.
2. Open the project folder.
3. Install dependencies:

   `pip install -r requirements.txt`

4. Start the application:

   `python app.py`

5. Open the local address displayed in your terminal in a web browser.

## Model Information

The project compares Multinomial Naive Bayes, Logistic Regression, and Linear SVM. Linear SVM was selected based on the evaluation results.

The reported evaluation uses a small educational dataset and should not be interpreted as guaranteed real-world phishing detection performance.

## Disclaimer

This project is developed for educational purposes. It should not be used as the sole method for deciding whether a message is safe or malicious.