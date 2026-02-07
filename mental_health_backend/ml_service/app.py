from flask import Flask, request, jsonify
import joblib
import pandas as pd
import random
from flask_cors import CORS

app = Flask(__name__)
CORS(app)   # 🔥 VERY IMPORTANT FOR FRONTEND

# Load model
model = joblib.load("model.pkl")

# Load dataset
df = pd.read_csv(
    "C:\\Users\\shiva\\OneDrive\\Desktop\\mental_health_backend\\ml_service\\data\\dataset.csv"
)

def generate_response(intent, severity, mode="friendly"):
    filtered = df[
        (df["intent"] == intent) &
        (df["severity"] == severity) &
        (df["tone"] == mode)
    ]

    if filtered.empty:
        filtered = df[(df["intent"] == intent)]

    if filtered.empty:
        return "I hear you. Do you want to talk more about it?"

    return random.choice(filtered["response"].tolist())


@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    if not data or "message" not in data:
        return jsonify({"reply": "Please tell me what's on your mind 🙂"}), 400

    text = data["message"]

    prediction = model.predict([text])[0]
    intent, severity = prediction.rsplit("_", 1)

    reply = generate_response(intent, severity)

    return jsonify({
        "intent": intent,
        "severity": severity,
        "reply": reply
    })


if __name__ == "__main__":
    app.run(port=5001, debug=True)
