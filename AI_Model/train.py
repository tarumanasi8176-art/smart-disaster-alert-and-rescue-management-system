
import pandas as pd
import numpy as np
import joblib
import time

from pathlib import Path
from sklearn.ensemble import RandomForestRegressor

BASE_DIR = Path(__file__).resolve().parent

DATA_PATH = (
    BASE_DIR / "dataset" / "processed"
    / "vegetation_fire_2024_2026.csv"
)

MODEL_PATH = (
    BASE_DIR / "saved_models"
    / "fire_model_2024_2025_test_2026.pkl"
)

# Load combined vegetation-fire data
df = pd.read_csv(DATA_PATH)

df["acq_date"] = pd.to_datetime(df["acq_date"])

df["daynight"] = df["daynight"].map({
    "D": 1,
    "N": 0
})

features = [
    "brightness",
    "bright_t31",
    "scan",
    "track",
    "daynight"
]

target = "frp"

# Train on 2024 and 2025
train_data = df[
    df["acq_date"].dt.year.isin([2024, 2025])
]

# Test on 2026
test_data = df[
    df["acq_date"].dt.year == 2026
]

X_train = train_data[features]
y_train = train_data[target]

X_test = test_data[features]
y_test = test_data[target]

print("TRAINING RECORDS:", len(X_train))
print("TESTING RECORDS:", len(X_test))

# Train model
print("\nTraining Fire AI Model...")

start_time = time.time()

fire_model = RandomForestRegressor(
    n_estimators=100,
    max_depth=15,
    min_samples_split=5,
    min_samples_leaf=2,
    random_state=42,
    n_jobs=-1
)

fire_model.fit(X_train, np.log1p(y_train))

training_time = time.time() - start_time

# Save model
MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
joblib.dump(fire_model, MODEL_PATH)

print("\nMODEL TRAINING COMPLETED!")
print("=========================")
print("Model: Random Forest Regressor")
print("Training records:", len(X_train))
print("Testing records:", len(X_test))
print("Training time:", round(training_time, 2), "seconds")
print("Saved model:", MODEL_PATH.name)
