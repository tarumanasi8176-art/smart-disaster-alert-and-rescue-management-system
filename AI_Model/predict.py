
import joblib
import numpy as np
import pandas as pd
from pathlib import Path

# Model location
BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = (
    BASE_DIR
    / "saved_models"
    / "fire_model_2024_2025_test_2026.pkl"
)

# Load updated Fire AI model
fire_model = joblib.load(MODEL_PATH)


def predict_fire_frp(
    brightness,
    bright_t31,
    scan,
    track,
    daynight
):
    if isinstance(daynight, str):
        daynight = daynight.upper()

    daynight_values = {"D": 1, "N": 0}

    if daynight in daynight_values:
        daynight = daynight_values[daynight]

    if daynight not in [0, 1]:
        raise ValueError("daynight must be D, N, 0, or 1")

    input_data = pd.DataFrame([{
        "brightness": brightness,
        "bright_t31": bright_t31,
        "scan": scan,
        "track": track,
        "daynight": daynight
    }])

    log_prediction = fire_model.predict(input_data)

    frp_prediction = np.expm1(log_prediction[0])

    return round(float(frp_prediction), 2)


if __name__ == "__main__":

    result = predict_fire_frp(
        brightness=342.77,
        bright_t31=302.57,
        scan=0.46,
        track=0.47,
        daynight="D"
    )

    print("UPDATED FIRE AI PREDICTION")
    print("==========================")
    print("Estimated FRP:", result)
