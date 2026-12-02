import pandas as pd
import joblib
import numpy as np
from pathlib import Path

MODEL_PATH = Path(__file__).parent / "saved_models" / "drought_model.pkl"

artifact = joblib.load(MODEL_PATH)
model = artifact["model"]

FEATURES = artifact["features"]

SEVERITY = {
    "NORMAL": "LOW",
    "D0_ABNORMALLY_DRY": "LOW",
    "D1_MODERATE": "MODERATE",
    "D2_SEVERE": "HIGH",
    "D3_EXTREME": "VERY_HIGH",
    "D4_EXCEPTIONAL": "CRITICAL"
}


def predict_drought(latitude, longitude, recent_cdi_values):
    """
    Predict drought category one week ahead.

    recent_cdi_values must contain four readings:
    newest first, followed by the three previous weekly readings.
    """

    try:
        latitude = float(latitude)
        longitude = float(longitude)
        values = [float(x) for x in recent_cdi_values]
    except (TypeError, ValueError):
        raise ValueError("Coordinates and CDI readings must be numeric.")

    if not np.isfinite([latitude, longitude, *values]).all():
        raise ValueError("Inputs must contain finite numeric values.")

    if not -90 <= latitude <= 90:
        raise ValueError("Invalid latitude.")

    if not -180 <= longitude <= 180:
        raise ValueError("Invalid longitude.")

    if len(values) != 4:
        raise ValueError("Exactly four weekly CDI readings are required.")

    input_data = pd.DataFrame([values], columns=FEATURES)

    prediction = model.predict(input_data)[0]
    probabilities = model.predict_proba(input_data)[0]

    class_probabilities = {
        name: round(float(prob), 4)
        for name, prob in zip(model.classes_, probabilities)
    }

    return {
        "disaster": "DROUGHT",
        "latitude": latitude,
        "longitude": longitude,
        "predicted_category": prediction,
        "severity": SEVERITY[prediction],
        "prediction_horizon": "1 week",
        "confidence": round(float(max(probabilities)), 4),
        "class_probabilities": class_probabilities,
        "input_recent_cdi": values,
        "method": "Random Forest Classification",
        "note": "Historical CDI-based estimate, not a live official drought warning."
    }


if __name__ == "__main__":
    result = predict_drought(
        18.5204,
        73.8567,
        [-0.8, -0.6, -0.4, -0.2]
    )

    for key, value in result.items():
        print(f"{key}: {value}")
