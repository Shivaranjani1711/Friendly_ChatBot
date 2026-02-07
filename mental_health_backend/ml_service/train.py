import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
import joblib

# Load dataset
df = pd.read_csv("C:\\Users\\shiva\\OneDrive\\Desktop\\mental_health_backend\\ml_service\\data\\dataset.csv")

# Combine intent + severity as label
df["label"] = df["intent"] + "_" + df["severity"]

X = df["user_input"]
y = df["label"]

# ML Pipeline
model = Pipeline([
    ("tfidf", TfidfVectorizer(
        ngram_range=(1,2),
        stop_words="english"
    )),
    ("clf", LogisticRegression(max_iter=1000))
])

# Train
model.fit(X, y)

# Save model
joblib.dump(model, "model.pkl")
# joblib.dump(vectorizer, "vectorizer.pkl")

print("✅ Model trained and saved successfully")
