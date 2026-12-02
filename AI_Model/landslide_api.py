def assess_landslide_risk(
    rain_event_day_mm,
    rain_previous_3_days_mm,
    rain_previous_7_days_mm,
    slope_degrees,
    elevation_m
):
    values = [
        rain_event_day_mm,
        rain_previous_3_days_mm,
        rain_previous_7_days_mm,
        slope_degrees,
        elevation_m
    ]

    if any(v < 0 for v in values):
        raise ValueError("Inputs cannot be negative.")

    if slope_degrees > 90:
        raise ValueError("Slope must be between 0 and 90 degrees.")

    if rain_event_day_mm >= 204.5:
        alert = "EXTREMELY HEAVY RAINFALL"
    elif rain_event_day_mm >= 115.6:
        alert = "VERY HEAVY RAINFALL"
    elif rain_event_day_mm >= 64.5:
        alert = "HEAVY RAINFALL"
    else:
        alert = "NO IMD HEAVY-RAINFALL CATEGORY REACHED"

    if slope_degrees >= 30:
        terrain = "Very steep terrain"
    elif slope_degrees >= 15:
        terrain = "Steep terrain"
    else:
        terrain = "Gentle to moderate terrain"

    return {
        "rainfall_alert": alert,
        "event_day_rainfall_mm": round(rain_event_day_mm, 2),
        "previous_3_days_rainfall_mm": round(rain_previous_3_days_mm, 2),
        "previous_7_days_rainfall_mm": round(rain_previous_7_days_mm, 2),
        "slope_degrees": round(slope_degrees, 2),
        "elevation_m": round(elevation_m, 2),
        "terrain_description": terrain,
        "warning": "Experimental rainfall and terrain screening only. This is not a validated landslide prediction or official warning."
    }
