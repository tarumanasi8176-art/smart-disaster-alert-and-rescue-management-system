from pathlib import Path
import joblib
import math

MODEL_PATH = Path(__file__).parent / "saved_models" / "earthquake_grid_model.pkl"

_model = joblib.load(MODEL_PATH)
_grid = _model["grid"]
GRID_SIZE = _model["grid_size_degrees"]


def analyze_earthquake(latitude, longitude, magnitude, depth_km):
    """
    Analyse an earthquake using its magnitude, depth,
    and historical seismic activity in its geographical cell.

    This function does not predict future earthquakes.
    """

    values = [latitude, longitude, magnitude, depth_km]

    try:
        latitude, longitude, magnitude, depth_km = map(float, values)
    except (TypeError, ValueError):
        raise ValueError("All inputs must be valid numbers.")

    if not all(math.isfinite(v) for v in [
        latitude, longitude, magnitude, depth_km
    ]):
        raise ValueError("Inputs must be finite numbers.")

    if not -90 <= latitude <= 90:
        raise ValueError("Latitude must be between -90 and 90.")

    if not -180 <= longitude <= 180:
        raise ValueError("Longitude must be between -180 and 180.")

    if not -2 <= magnitude <= 10:
        raise ValueError("Magnitude must be between -2 and 10.")

    if depth_km < 0:
        raise ValueError("Depth cannot be negative.")

    # Broad magnitude-based event severity categories
    if magnitude < 3:
        severity = "MICRO"
    elif magnitude < 4:
        severity = "MINOR"
    elif magnitude < 5:
        severity = "LIGHT"
    elif magnitude < 6:
        severity = "MODERATE"
    elif magnitude < 7:
        severity = "STRONG"
    else:
        severity = "MAJOR"

    # Depth classification
    if depth_km <= 70:
        depth_category = "SHALLOW"
    elif depth_km <= 300:
        depth_category = "INTERMEDIATE"
    else:
        depth_category = "DEEP"

    # Identify geographical grid cell
    latitude_cell = math.floor(latitude / GRID_SIZE) * GRID_SIZE
    longitude_cell = math.floor(longitude / GRID_SIZE) * GRID_SIZE

    match = _grid[
        (_grid["latitude_cell"] == latitude_cell) &
        (_grid["longitude_cell"] == longitude_cell)
    ]

    if match.empty:
        historical_activity = {
            "available": False,
            "total_events": 0,
            "active_years": 0,
            "persistent_hotspot": False,
            "message": "No historical records in this grid cell."
        }
    else:
        cell = match.iloc[0]

        historical_activity = {
            "available": True,
            "total_events": int(cell["total_events"]),
            "active_years": int(cell["active_years"]),
            "busiest_year_share": round(
                float(cell["busiest_year_share"]), 4
            ),
            "persistent_hotspot": bool(
                cell["persistent_hotspot"]
            ),
            "sequence_influenced": bool(
                cell["sequence_influenced"]
            )
        }

    return {
        "latitude": latitude,
        "longitude": longitude,
        "magnitude": magnitude,
        "depth_km": depth_km,
        "severity": severity,
        "depth_category": depth_category,
        "historical_activity": historical_activity,
        "analysis_period": "2010-2025",
        "method": "Magnitude assessment and historical 0.5-degree grid analysis",
        "limitation": (
            "This analysis does not predict future earthquakes "
            "or determine expected damage. Actual impact depends "
            "on location, distance, population, building strength, "
            "ground conditions and other factors."
        )
    }
