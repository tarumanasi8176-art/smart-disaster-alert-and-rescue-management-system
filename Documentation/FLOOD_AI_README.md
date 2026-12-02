
# Flood Alert Module

## 1. Station
- Station: Bhadrachalam
- River: Godavari
- State: Telangana, India

## 2. Data source
- Central Water Commission (CWC) river water-level data.
- Historical data was checked against official CWC flood reports.
- A third-party mirror of CWC data was used for the Bhadrachalam historical series.

## 3. Alert thresholds
- Normal: below 45.72 metres
- Warning: 45.72 metres or above
- Danger: 48.77 metres or above
- Highest Flood Level: 55.66 metres

## 4. Forecasting approach
The selected forecasting method is the persistence baseline.

It uses the current observed water level to estimate next-day warning risk:
- Current level >= 45.72 m: WARNING RISK
- Current level < 45.72 m: NO WARNING PREDICTED

This is a baseline forecasting method, not a trained machine-learning model.

## 5. Evaluation
Chronological evaluation:
- Training period: 2022–2024
- Held-out test period: 2025
- Test records: 149
- Actual next-day warning days: 18

Persistence baseline:
- Balanced Accuracy: 90.52%
- Precision: 83.33%
- Recall: 83.33%
- F1 Score: 83.33%
- False alerts: 3
- Missed warning days: 3

Random Forest and trend forecasting were also tested.
Neither outperformed the persistence baseline overall.

## 6. API

File: AI_Model/flood_api.py

Function:
predict_flood_status(current_water_level)

The API:
- Validates water-level input.
- Classifies current status as NORMAL, WARNING, or DANGER.
- Assigns alert severity as LOW, MEDIUM, or HIGH.
- Generates an alert message.
- Estimates next-day warning risk using the persistence baseline.
- Returns station and river information.
- Returns warning, danger, and highest flood-level thresholds.
- Includes measurement unit, data source, and forecast limitation metadata.

Input:
Current water level in metres.

Output:
A Python dictionary containing the flood alert information.

The function is ready for integration with the Flask backend.
It is not yet a standalone HTTP endpoint.

## 7. Limitations
- Currently configured for Bhadrachalam only.
- Does not predict the exact future water level.
- Does not predict tomorrow's danger level separately.
- Persistence forecasting may miss sudden rises in water level.
- The 2025 test set contained no danger days, so future danger prediction has not been      validated.
- This module should not replace official CWC flood warnings.
- Live CWC or IoT water-level data integration is not yet implemented.

## 8. API Testing

The following tests were performed successfully:

- Normal, Warning, and Danger classification.
- Warning threshold boundary: 45.72 metres.
- Danger threshold boundary: 48.77 metres.
- Highest Flood Level classification: 55.66 metres.
- Invalid input handling: None, text, negative values, NaN, and infinity.
- JSON serialization of API response.
- Verification of all API response fields.

All performed tests passed.

## 9. Future Integration

- Connect the API to the Flask backend.
- Receive water-level readings from supported data sources or IoT sensors.
- Display flood alerts in the frontend.
- Integrate notification and rescue-management features.