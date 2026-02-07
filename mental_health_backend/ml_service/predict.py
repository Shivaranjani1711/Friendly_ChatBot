import joblib
import pandas as pd
import random

# -----------------------------
# Load trained ML model
# -----------------------------
model = joblib.load("model.pkl")

# -----------------------------
# Load dataset (responses)
# -----------------------------
df = pd.read_csv(
    "C:\\Users\\shiva\\OneDrive\\Desktop\\mental_health_backend\\ml_service\\data\\dataset.csv"
)

# -----------------------------
# Predict intent & severity
# -----------------------------
def predict_intent(text):
    prediction = model.predict([text])[0]
    intent, severity = prediction.rsplit("_", 1)
    return intent, severity


# -----------------------------
# Generate response
# -----------------------------
def generate_response(intent, severity, mode="friendly"):
    filtered = df[
        (df["intent"] == intent) &
        (df["severity"] == severity) &
        (df["tone"] == mode)
    ]

    # Fallback if no exact match
    if filtered.empty:
        filtered = df[
            (df["intent"] == intent) &
            (df["tone"] == mode)
        ]

    # Final fallback
    if filtered.empty:
        return "I hear you. Do you want to talk more about it?"

    responses = filtered["response"].tolist()
    return random.choice(responses)


# -----------------------------
# Chat loop
# -----------------------------
if __name__ == "__main__":
    print("🧠 Mental Health Chatbot (type 'exit' to quit)\n")

    MODE = "friendly"   # change to "professional" if needed

    while True:
        user_msg = input("User: ")

        if user_msg.lower() == "ok bye":
            print("Bot: Take care. I’m always here if you need me 💙")
            break

        intent, severity = predict_intent(user_msg)
        reply = generate_response(intent, severity, mode=MODE)

        print(f"Bot ({intent}, {severity}): {reply}\n")
