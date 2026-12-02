
import pandas as pd
import numpy as np
import joblib

from pathlib import Path
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

BASE_DIR = Path(__file__).resolve().parent

DATA_PATH = (
    BASE_DIR / "dataset" / "processed"
    / "vegetation_fire_2024_2026.csv"
)

MODEL_PATH = (
    BASE_DIR / "saved_models"
    / "fire_model_2024_2025_test_2026.pkl"
)

# Load dataset and model
df = pd.read_csv(DATA_PATH)

df["acq_date"] = pd.to_datetime(df["acq_date"])

df["daynight"] = df["daynight"].map({
    "D": 1,
    "N": 0
})

fire_model = joblib.load(MODEL_PATH)

features = [
    "brightness",
    "bright_t31",
    "scan",
    "track",
    "daynight"
]

# Separate training and testing data
train_data = df[
    df["acq_date"].dt.year.isin([2024, 2025])
]

test_data = df[
    df["acq_date"].dt.year == 2026
]

X_train = train_data[features]
y_train = train_data["frp"]

X_test = test_data[features]
y_test = test_data["frp"]

# Model predictions
log_predictions = fire_model.predict(X_test)
y_pred = np.expm1(log_predictions)

# Calculate evaluation metrics
mae = mean_absolute_error(y_test, y_pred)

rmse = np.sqrt(
    mean_squared_error(y_test, y_pred)
)

r2 = r2_score(y_test, y_pred)

# Baseline comparison
baseline_prediction = np.median(y_train)

baseline_predictions = np.full(
    len(y_test),
    baseline_prediction
)

baseline_mae = mean_absolute_error(
    y_test,
    baseline_predictions
)

baseline_rmse = np.sqrt(
    mean_squared_error(y_test, baseline_predictions)
)

# Display results
print("UPDATED FIRE AI MODEL EVALUATION")
print("================================")
print("Training records:", len(X_train))
print("Testing records:", len(X_test))

print("\nMODEL PERFORMANCE")
print("=================")
print("MAE:", round(mae, 4))
print("RMSE:", round(rmse, 4))
print("R2 Score:", round(r2, 4))

print("\nBASELINE PERFORMANCE")
print("====================")
print("Baseline MAE:", round(baseline_mae, 4))
print("Baseline RMSE:", round(baseline_rmse, 4))

# Feature importance
importance_df = pd.DataFrame({
    "Feature": features,
    "Importance": fire_model.feature_importances_
})

importance_df = importance_df.sort_values(
    by="Importance",
    ascending=False
)

print("\nFEATURE IMPORTANCE")
print("==================")
print(importance_df.to_string(index=False))
