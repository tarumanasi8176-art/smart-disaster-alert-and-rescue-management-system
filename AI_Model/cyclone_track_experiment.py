import numpy as np
import pandas as pd
from pathlib import Path
from sklearn.ensemble import RandomForestRegressor
from sklearn.multioutput import MultiOutputRegressor

DATA = Path("dataset/raw/north_indian_ocean_cyclones.csv")

df = pd.read_csv(DATA, skiprows=[1], low_memory=False)
df = df[df["BASIN"].eq("NI")].copy()

df["ISO_TIME"] = pd.to_datetime(df["ISO_TIME"], utc=True, errors="coerce")
df["SEASON"] = pd.to_numeric(df["SEASON"], errors="coerce")
for col in ["LAT", "LON"]:
    df[col] = pd.to_numeric(df[col], errors="coerce")

def newdelhi_original(flag):
    flag = str(flag)
    return len(flag) >= 6 and flag[5].upper() == "O"

df = df[
    df["SEASON"].between(2007, 2025)
    & df["ISO_TIME"].notna()
    & df["LAT"].between(-90, 90)
    & df["LON"].between(-180, 180)
    & df["IFLAG"].apply(newdelhi_original)
].copy()

rows = []

for sid, storm in df.groupby("SID"):
    storm = storm.sort_values("ISO_TIME").drop_duplicates("ISO_TIME")
    records = storm.to_dict("records")
    lookup = {r["ISO_TIME"]: r for r in records}

    for current in records:
        t = current["ISO_TIME"]
        p1 = lookup.get(t - pd.Timedelta(hours=3))
        p0 = lookup.get(t - pd.Timedelta(hours=6))
        nxt = lookup.get(t + pd.Timedelta(hours=3))

        if p0 is None or p1 is None or nxt is None:
            continue

        lat0, lon0 = float(p0["LAT"]), float(p0["LON"])
        lat1, lon1 = float(p1["LAT"]), float(p1["LON"])
        lat2, lon2 = float(current["LAT"]), float(current["LON"])
        lat3, lon3 = float(nxt["LAT"]), float(nxt["LON"])

        def dlon(a, b):
            return (b - a + 180) % 360 - 180

        prev_dlat = lat1 - lat0
        prev_dlon = dlon(lon0, lon1)
        curr_dlat = lat2 - lat1
        curr_dlon = dlon(lon1, lon2)

        rows.append({
            "sid": sid,
            "season": int(current["SEASON"]),
            "lat": lat2,
            "lon": lon2,
            "month_sin": np.sin(2 * np.pi * t.month / 12),
            "month_cos": np.cos(2 * np.pi * t.month / 12),
            "prev_dlat": prev_dlat,
            "prev_dlon": prev_dlon,
            "curr_dlat": curr_dlat,
            "curr_dlon": curr_dlon,
            "accel_lat": curr_dlat - prev_dlat,
            "accel_lon": curr_dlon - prev_dlon,
            "prev_north_km": prev_dlat * 111.32,
            "prev_east_km": prev_dlon * 111.32 * np.cos(np.radians(lat1)),
            "curr_north_km": curr_dlat * 111.32,
            "curr_east_km": curr_dlon * 111.32 * np.cos(np.radians(lat2)),
            "target_dlat": lat3 - lat2,
            "target_dlon": dlon(lon2, lon3),
        })

data = pd.DataFrame(rows)

features = [
    "lat", "lon", "month_sin", "month_cos",
    "prev_dlat", "prev_dlon", "curr_dlat", "curr_dlon",
    "accel_lat", "accel_lon",
    "prev_north_km", "prev_east_km",
    "curr_north_km", "curr_east_km"
]

train = data[data["season"] <= 2021].copy()
test = data[data["season"].between(2022, 2025)].copy()

train_storms = set(train["sid"])
test_storms = set(test["sid"])
assert train_storms.isdisjoint(test_storms), "Storm leakage detected!"

X_train = train[features]
y_train = train[["target_dlat", "target_dlon"]]
X_test = test[features]

model = RandomForestRegressor(
    n_estimators=400,
    max_depth=10,
    min_samples_leaf=4,
    max_features=0.8,
    random_state=42,
    n_jobs=-1
)
model.fit(X_train, y_train)
pred = model.predict(X_test)

def haversine(lat1, lon1, lat2, lon2):
    radius = 6371.0
    a1, a2 = np.radians(lat1), np.radians(lat2)
    dlat = a2 - a1
    dlon = np.radians((lon2 - lon1 + 180) % 360 - 180)
    a = np.sin(dlat / 2)**2 + np.cos(a1) * np.cos(a2) * np.sin(dlon / 2)**2
    return 2 * radius * np.arcsin(np.sqrt(np.clip(a, 0, 1)))

actual_lat = test["lat"].to_numpy() + test["target_dlat"].to_numpy()
actual_lon = test["lon"].to_numpy() + test["target_dlon"].to_numpy()

baseline_lat = test["lat"].to_numpy() + test["curr_dlat"].to_numpy()
baseline_lon = test["lon"].to_numpy() + test["curr_dlon"].to_numpy()

model_lat = test["lat"].to_numpy() + pred[:, 0]
model_lon = test["lon"].to_numpy() + pred[:, 1]

baseline_error = haversine(test["lat"], test["lon"], actual_lat, actual_lon)
baseline_error = haversine(baseline_lat, baseline_lon, actual_lat, actual_lon)
model_error = haversine(model_lat, model_lon, actual_lat, actual_lon)

print("\nFINAL TRACK FORECAST EXPERIMENT")
print("=" * 45)
print("Training sequences:", len(train))
print("Training storms:", train["sid"].nunique())
print("Testing sequences:", len(test))
print("Testing storms:", test["sid"].nunique())
print("Overlapping storms:", len(train_storms & test_storms))

print("\n3-HOUR TRACK ERROR (KM)")
print("=" * 45)
print(f"Movement baseline MAE: {baseline_error.mean():.2f}")
print(f"Random Forest MAE:     {model_error.mean():.2f}")
print(f"Movement baseline median: {np.median(baseline_error):.2f}")
print(f"Random Forest median:     {np.median(model_error):.2f}")
print(f"Movement baseline 90th percentile: {np.percentile(baseline_error, 90):.2f}")
print(f"Random Forest 90th percentile:     {np.percentile(model_error, 90):.2f}")

improvement = (baseline_error.mean() - model_error.mean()) / baseline_error.mean() * 100
print(f"\nMAE improvement over baseline: {improvement:.2f}%")

print("\nRESULT:")
if improvement > 0:
    print("Random Forest improved on the movement baseline.")
else:
    print("Random Forest did NOT improve on the movement baseline.")

print("\nNo model has been saved. This is an evaluation experiment only.")
