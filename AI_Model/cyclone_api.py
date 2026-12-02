from cyclone_model import assess_cyclone_intensity


def predict_cyclone_intensity(
    wind_knots,
    distance_from_land_km=None,
    pressure_hpa=None,
    source_grade=None,
):
    """
    Assess current cyclone intensity from observed New Delhi wind.

    This is a rules-based assessment, not a future cyclone prediction.
    """

    return assess_cyclone_intensity(
        wind_knots=wind_knots,
        distance_from_land_km=distance_from_land_km,
        pressure_hpa=pressure_hpa,
        source_grade=source_grade,
    )


if __name__ == "__main__":
    import json

    result = predict_cyclone_intensity(
        wind_knots=75,
        distance_from_land_km=150,
        pressure_hpa=970,
        source_grade="VSCS",
    )

    print(json.dumps(result, indent=4))
