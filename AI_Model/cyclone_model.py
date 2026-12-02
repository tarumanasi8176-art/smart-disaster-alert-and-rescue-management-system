import math


WIND_CATEGORIES = [
    (17, "L", "Low Pressure Area"),
    (28, "D", "Depression"),
    (34, "DD", "Deep Depression"),
    (48, "CS", "Cyclonic Storm"),
    (64, "SCS", "Severe Cyclonic Storm"),
    (90, "VSCS", "Very Severe Cyclonic Storm"),
    (120, "ESCS", "Extremely Severe Cyclonic Storm"),
    (float("inf"), "SUCS", "Super Cyclonic Storm"),
]


def _optional_number(value, field_name):
    if value is None:
        return None

    if isinstance(value, bool):
        raise ValueError(f"{field_name} must be numeric.")

    try:
        number = float(value)
    except (TypeError, ValueError):
        raise ValueError(f"{field_name} must be numeric.")

    if math.isnan(number):
        return None

    if not math.isfinite(number):
        raise ValueError(f"{field_name} must be finite.")

    return number


def classify_cyclone_wind(wind_knots):
    wind = _optional_number(wind_knots, "wind_knots")

    if wind is None:
        return None

    if wind < 0:
        raise ValueError("Wind speed cannot be negative.")

    for upper_limit, code, label in WIND_CATEGORIES:
        if wind < upper_limit:
            return {
                "category_code": code,
                "category": label,
            }


def assess_cyclone_intensity(
    wind_knots,
    distance_from_land_km=None,
    pressure_hpa=None,
    source_grade=None,
):
    wind = _optional_number(wind_knots, "wind_knots")
    distance = _optional_number(
        distance_from_land_km,
        "distance_from_land_km",
    )
    pressure = _optional_number(pressure_hpa, "pressure_hpa")

    if wind is None:
        raise ValueError("A valid wind speed is required.")

    if wind < 0:
        raise ValueError("Wind speed cannot be negative.")

    if distance is not None and distance < 0:
        raise ValueError("Distance from land cannot be negative.")

    if pressure is not None and pressure <= 0:
        raise ValueError("Pressure must be greater than zero.")

    intensity = classify_cyclone_wind(wind)

    if distance is None:
        location_group = "UNKNOWN"
        caution = (
            "Distance from land is unavailable. "
            "Location-specific interpretation cannot be provided."
        )
    elif distance == 0:
        location_group = "OVER_LAND"
        caution = (
            "The observation is over land. Wind category alone "
            "does not establish the official land-based system "
            "classification."
        )
    else:
        location_group = "OVER_SEA"
        caution = (
            "This is a wind-derived intensity category, "
            "not an official IMD warning."
        )

    normalized_grade = (
        str(source_grade).strip().upper()
        if source_grade is not None
        else None
    )

    if normalized_grade == "SCS(H)":
        normalized_grade = "SUCS"

    return {
        "disaster_type": "CYCLONE",
        "assessment_type": "CURRENT_INTENSITY",
        "wind_speed_knots": wind,
        "wind_averaging_period": "3-minute sustained wind",
        "intensity_code": intensity["category_code"],
        "intensity_category": intensity["category"],
        "pressure_hpa": pressure,
        "distance_from_land_km": distance,
        "location_group": location_group,
        "original_source_grade": source_grade,
        "normalized_source_grade": normalized_grade,
        "source_grade_matches_wind_category": (
            normalized_grade == intensity["category_code"]
            if normalized_grade is not None
            else None
        ),
        "method": "RULE_BASED_WIND_CLASSIFICATION",
        "caution": caution,
        "limitation": (
            "This component assesses observed intensity only. "
            "It does not predict cyclone formation, future intensity, "
            "track, or landfall."
        ),
    }
