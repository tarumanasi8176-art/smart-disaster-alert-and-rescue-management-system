def calculate_risk(
    water_level=0,
    temperature=0,
    gas_level=0,
    vibration=0,
    rainfall=0,
    soil_moisture=0
):
    """
    Calculate disaster risk based on simulated sensor values.

    Returns:
        risk_score
        risk_level
        disaster_type
        individual_scores
    """

    scores = {}

    # -------------------------
    # FLOOD
    # -------------------------
    flood_score = 0

    if water_level >= 80:
        flood_score += 60
    elif water_level >= 60:
        flood_score += 40
    elif water_level >= 40:
        flood_score += 20

    if rainfall >= 80:
        flood_score += 40
    elif rainfall >= 60:
        flood_score += 25
    elif rainfall >= 40:
        flood_score += 10

    scores["FLOOD"] = min(flood_score, 100)

    # -------------------------
    # EARTHQUAKE
    # -------------------------
    earthquake_score = 0

    if vibration >= 2.0:
        earthquake_score = 100
    elif vibration >= 1.5:
        earthquake_score = 80
    elif vibration >= 1.0:
        earthquake_score = 50
    elif vibration >= 0.5:
        earthquake_score = 25

    scores["EARTHQUAKE"] = earthquake_score

    # -------------------------
    # LANDSLIDE
    # -------------------------
    landslide_score = 0

    if soil_moisture >= 80:
        landslide_score += 50
    elif soil_moisture >= 60:
        landslide_score += 30

    if rainfall >= 80:
        landslide_score += 30
    elif rainfall >= 60:
        landslide_score += 20

    if vibration >= 1.0:
        landslide_score += 20

    scores["LANDSLIDE"] = min(landslide_score, 100)

    # -------------------------
    # FIRE
    # -------------------------
    fire_score = 0

    if temperature >= 70:
        fire_score += 60
    elif temperature >= 50:
        fire_score += 40
    elif temperature >= 40:
        fire_score += 20

    if gas_level >= 500:
        fire_score += 40
    elif gas_level >= 300:
        fire_score += 25

    scores["FIRE"] = min(fire_score, 100)

    # -------------------------
    # GAS LEAKAGE
    # -------------------------
    gas_score = 0

    if gas_level >= 800:
        gas_score = 100
    elif gas_level >= 600:
        gas_score = 80
    elif gas_level >= 400:
        gas_score = 60
    elif gas_level >= 200:
        gas_score = 30

    scores["GAS_LEAKAGE"] = gas_score

    # -------------------------
    # HEAVY RAINFALL
    # -------------------------
    rainfall_score = 0

    if rainfall >= 90:
        rainfall_score = 100
    elif rainfall >= 75:
        rainfall_score = 80
    elif rainfall >= 60:
        rainfall_score = 60
    elif rainfall >= 40:
        rainfall_score = 30

    scores["HEAVY_RAINFALL"] = rainfall_score

    # -------------------------
    # Find highest risk
    # -------------------------
    disaster_type = max(scores, key=scores.get)
    risk_score = scores[disaster_type]

    # -------------------------
    # Risk level
    # -------------------------
    if risk_score >= 80:
        risk_level = "CRITICAL"
    elif risk_score >= 60:
        risk_level = "HIGH"
    elif risk_score >= 30:
        risk_level = "WARNING"
    else:
        risk_level = "SAFE"

    # If no meaningful risk exists
    if risk_score == 0:
        disaster_type = "NORMAL"

    return {
        "risk_score": risk_score,
        "risk_level": risk_level,
        "disaster_type": disaster_type,
        "individual_scores": scores
    }