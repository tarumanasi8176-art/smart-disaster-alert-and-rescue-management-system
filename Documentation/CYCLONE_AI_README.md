# Cyclone AI Module

## 1. Module Overview

The Cyclone AI module assesses the current intensity of North Indian Ocean
cyclones using observed wind-speed data.

The current implementation is a rules-based intensity assessment.
It is not a trained machine-learning forecasting model.

## 2. Dataset

Source: NOAA International Best Track Archive for Climate Stewardship (IBTrACS).

File:
- AI_Model/dataset/raw/north_indian_ocean_cyclones.csv

Geographical scope:
- North Indian Ocean basin (NI)

Analysis period:
- 2007–2025

Primary observations:
- New Delhi agency wind observations
- Original-report quality flag (O)
- 4,118 valid wind observations
- 189 unique storms

Wind measurement:
- 3-minute sustained wind
- Unit: knots

Supporting fields:
- New Delhi pressure (hPa)
- Distance from land (km)
- Original New Delhi source grade
- Latitude and longitude
- Observation time and storm identifier

## 3. Intensity Classification

Wind-derived categories:

| Category | Wind speed (knots) |
|---|---:|
| Low Pressure Area (L) | Below 17 |
| Depression (D) | 17–27 |
| Deep Depression (DD) | 28–33 |
| Cyclonic Storm (CS) | 34–47 |
| Severe Cyclonic Storm (SCS) | 48–63 |
| Very Severe Cyclonic Storm (VSCS) | 64–89 |
| Extremely Severe Cyclonic Storm (ESCS) | 90–119 |
| Super Cyclonic Storm (SUCS) | 120 or above |

These are wind-derived categories. The module does not replace official IMD
operational assessment or warnings.

## 4. Location Handling

The assessment identifies observations as:

- OVER_SEA: distance from land is greater than zero.
- OVER_LAND: distance from land is zero.
- UNKNOWN: distance from land is unavailable.

For over-land observations, the API provides a caution because wind speed
alone does not establish the full official land-based system classification.

## 5. Source Grade Validation

Original New Delhi source grades were compared with categories derived
from wind speed.

Results for 4,118 original observations:

- Matching observations: 3,970
- Mismatching observations: 148
- Agreement: 96.41%
- Mismatch percentage: 3.59%

Source grades are preserved separately. They are not silently overwritten.

Differences can arise from source classification conventions and
observation-specific discrepancies.

## 6. Implementation Files

- cyclone_model.py: wind classification and intensity assessment logic.
- cyclone_api.py: Python function for backend integration.

Main function:

predict_cyclone_intensity(
    wind_knots,
    distance_from_land_km=None,
    pressure_hpa=None,
    source_grade=None
)

The function returns a dictionary containing:
- Disaster type
- Assessment type
- Wind speed and averaging period
- Intensity code and category
- Pressure
- Distance from land
- Location group
- Original source grade
- Source-grade agreement
- Assessment method
- Caution and limitations

## 7. Validation

Completed tests include:

- All 16 wind threshold boundary tests passed.
- Sea observation test passed.
- Land observation test passed.
- Missing optional information test passed.
- Invalid input validation passed.
- JSON serialization passed.
- Five real-data sample tests passed.
- Full validation of all 4,118 original observations passed.

## 8. Track Forecasting Experiment

A 3-hour track forecasting experiment was evaluated using storm-separated
training and testing data.

Dataset:
- Training: 1,928 sequences from 126 storms.
- Testing: 511 sequences from 48 separate storms.
- No storm overlap between training and testing.

Results:

| Method | Mean track error |
|---|---:|
| Movement baseline | 18.03 km |
| Random Forest | 19.52 km |

The Random Forest was 8.28% worse than the movement baseline.
It was therefore not accepted as a final forecasting model.

No validated machine-learning track forecasting model is currently
included in this module.

## 9. Important Limitations

- Assesses observed cyclone intensity only.
- Does not predict cyclone formation.
- Does not predict future intensity.
- Does not predict cyclone track or landfall.
- Does not issue official IMD warnings.
- Does not currently connect to live NOAA, IMD or IoT observations.
- Backend and frontend integration remain pending.

## 10. Future Integration

The Python assessment function can be called by the Flask backend after
integration with a reliable live observation source.

The backend should validate incoming measurements and preserve their
source, observation time, units and quality information.

## Final Track Forecasting Experiment

A second Random Forest experiment used additional movement-history features, including previous movement, current movement, acceleration, and month.

### Evaluation
- Training: 1,685 sequences from 78 storms (2007–2021).
- Testing: 391 sequences from 19 storms (2022–2025).
- Overlapping storms: 0.
- Forecast horizon: 3 hours.

### Results

| Metric | Movement Baseline | Random Forest |
|---|---:|---:|
| Mean absolute track error | 17.06 km | 17.57 km |
| Median track error | 15.27 km | 14.67 km |
| 90th percentile error | 30.55 km | 30.05 km |

Random Forest had 3.00% higher mean absolute error than the movement baseline. Although its median and 90th-percentile errors were slightly lower, it did not meet the primary acceptance criterion.

No track forecasting model was saved or accepted for operational use.

### Final Cyclone Module Scope

The implemented and validated component provides rules-based current cyclone intensity assessment from observed wind speed using documented category thresholds.

It does not provide a validated future cyclone intensity or track prediction. Track forecasting remains future work and requires better predictive performance and further independent validation.
