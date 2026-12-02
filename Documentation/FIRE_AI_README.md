# Fire AI Module

## 1. Overview

The Fire AI module uses NASA FIRMS VIIRS satellite fire-detection data to estimate Fire Radiative Power (FRP) for detected vegetation-fire hotspots.

**Important:** This module estimates fire intensity (FRP). It does not predict whether a fire will occur or predict future fire outbreaks.

## 2. Data Source

- Source: NASA FIRMS (Fire Information for Resource Management System).
- Satellite: NOAA-20 VIIRS.
- Geographic coverage: India.
- Data years: 2024, 2025 and 2026.
- 2026 dataset coverage: January to August 2026.
- Combined dataset: 1,781,465 records.
- Processed dataset: Vegetation-fire detections (`type = 0`).

Raw datasets:

- `AI_Model/dataset/raw/fire_data_v3.csv`
- `AI_Model/dataset/raw/fire_data_2025_noaa20.csv`
- `AI_Model/dataset/raw/fire_data_2025_2026_noaa20.csv`

Processed datasets:

- `AI_Model/dataset/processed/combined_fire_2024_2026.csv`
- `AI_Model/dataset/processed/vegetation_fire_2024_2026.csv`

## 3. Data Preprocessing

- Combined the 2024, 2025 and 2026 datasets.
- Checked and removed duplicate records.
- Selected vegetation-fire detections.
- Prepared the input features and FRP target.
- Applied log transformation to FRP during model training.

## 4. Machine Learning Model

Algorithm: Random Forest Regressor.

Input features:

- Brightness
- Brightness temperature (bright_t31)
- Scan
- Track
- Day/Night indicator

Target:

- Fire Radiative Power (FRP)

Model configuration:

- Number of trees: 100
- Maximum depth: 15
- Minimum samples split: 5
- Minimum samples leaf: 2
- Random state: 42

The model was trained using 2024 and 2025 data and evaluated using 2026 data.

## 5. Model Evaluation

Chronological evaluation:

- Training records: 1,081,972
- Testing records: 491,586
- Training period: 2024-2025
- Testing period: January-August 2026

Random Forest Regressor results:

- Mean Absolute Error (MAE): 3.0397
- Root Mean Squared Error (RMSE): 11.8355
- R² Score: 0.3243

Median baseline results:

- MAE: 4.5343
- RMSE: 14.6907

The Random Forest model performed better than the median baseline on the held-out 2026 dataset.

## 6. Saved Model

Saved model file:

`AI_Model/saved_models/fire_model_2024_2025_test_2026.pkl`

The saved model is used by the Fire prediction module.

## 7. Fire Prediction API

File:

`AI_Model/fire_api.py`

Function:

`predict_fire_frp(brightness, bright_t31, scan, track, daynight)`

The API:

- Accepts satellite fire-detection features.
- Validates and processes the input through the prediction pipeline.
- Estimates Fire Radiative Power.
- Returns the predicted FRP value.

Output:

Estimated Fire Radiative Power (FRP).

The API is a Python function ready for backend integration. It is not a standalone HTTP endpoint.

## 8. Testing

The Fire prediction function was tested successfully using sample satellite detection values.

Example test:

`predict_fire_frp(342.77, 302.57, 0.46, 0.47, 'D')`

The tested prediction was approximately 6.4 FRP.

## 9. Limitations

- The model estimates FRP for satellite-detected presumed vegetation-fire hotspots.
- It does not predict future fire occurrence.
- Satellite detection data may not include every fire.
- NASA confidence values are algorithmic detection-confidence indicators, not ground-truth fire labels.
- Model performance depends on the quality and distribution of satellite input data.
- The module should not replace official fire monitoring and emergency services.

## 10. Future Integration

- Integrate the Fire prediction function with the backend.
- Connect supported satellite fire-detection data sources.
- Display detected fire hotspots and estimated FRP in the frontend.
- Integrate fire alerts with the disaster alert and rescue management system.