# Drought AI Module

## 1. Module Overview
One-week-ahead drought category classification using historical India Drought Monitor CDI data.

## 2. Dataset
- Weekly observations: 281
- Grid points: 4,537
- Total records: 1,274,897
- Missing CDI values: 12,673
- Period: 14 July 2021 to 25 November 2026

## 3. Model
Algorithm: RandomForestClassifier
- Trees: 80
- Maximum depth: 12
- Minimum samples per leaf: 10
- Training records: 1,244,188
- Prediction horizon: One week

## 4. Evaluation

| Metric | Persistence | Random Forest |
|---|---:|---:|
| Accuracy | 90.71% | 91.02% |
| Balanced accuracy | 79.20% | 80.24% |
| Macro F1 | 79.98% | 80.70% |

The model performed slightly better than the persistence baseline in the historical holdout evaluation.

## 5. API
File: drought_api.py

Function:
predict_drought(latitude, longitude, recent_cdi_values)

Requires four weekly CDI readings, newest first.

Returns predicted drought category, severity, confidence and class probabilities.

## 6. Limitations
- Historical CDI-based prediction only.
- Not an official drought warning.
- Live data integration is pending.
- Independent future validation is still required.
- Coordinates are not independently checked against the official grid.

## 7. Completion
Standalone dataset preparation, classification, model training, preliminary evaluation, model saving, API development and input validation are complete.

Backend, frontend and live-data integration remain pending.
