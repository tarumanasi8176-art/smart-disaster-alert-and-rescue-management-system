
"""
Flood Alert API
Station: Bhadrachalam, Godavari River

Current status: Official CWC water-level thresholds.
Forecast: Persistence baseline (not a trained ML model).
"""

import math

STATION_NAME = "Bhadrachalam"
RIVER_NAME = "Godavari"

WARNING_LEVEL = 45.72
DANGER_LEVEL = 48.77
HIGHEST_FLOOD_LEVEL = 55.66


def predict_flood_status(current_water_level):
    """
    Classify current flood status and estimate next-day
    warning risk using the persistence baseline.
    """

    # Validate input
    try:
        water_level = float(current_water_level)
    except (TypeError, ValueError):
        raise ValueError("Water level must be a valid number.")

    if not math.isfinite(water_level) or water_level < 0:
        raise ValueError(
            "Water level must be a finite, non-negative number."
        )

    # Determine current flood status
    if water_level >= DANGER_LEVEL:
        current_status = "DANGER"
        alert_message = "Danger level reached. Immediate attention required."
        severity = "HIGH"

    elif water_level >= WARNING_LEVEL:
        current_status = "WARNING"
        alert_message = "Warning level reached. Monitor water levels."
        severity = "MEDIUM"

    else:
        current_status = "NORMAL"
        alert_message = "Water level is below the warning threshold."
        severity = "LOW"

    # Persistence baseline forecast
    if water_level >= WARNING_LEVEL:
        tomorrow_prediction = "WARNING RISK"
    else:
        tomorrow_prediction = "NO WARNING PREDICTED"

    return {
        "station": STATION_NAME,
        "river": RIVER_NAME,
        "current_water_level": water_level,
        "current_status": current_status,
        "severity": severity,
        "alert_message": alert_message,
        "tomorrow_prediction": tomorrow_prediction,
        "warning_threshold": WARNING_LEVEL,
        "danger_threshold": DANGER_LEVEL,
        "highest_flood_level": HIGHEST_FLOOD_LEVEL,
        "prediction_method": "Persistence Baseline",
        "unit": "meter",
        "forecast_note": (
            "Next-day warning risk is estimated using the "
            "persistence baseline. It is not a guaranteed forecast."
        ),
        "data_source": "CWC water-level thresholds"
    }
