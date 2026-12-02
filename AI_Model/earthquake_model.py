from pathlib import Path
import joblib
import numpy as np
import pandas as pd

DATA_PATH = Path("dataset/raw/india_earthquakes_2010_2025.csv")
OUTPUT_CSV = Path("dataset/processed/earthquake_grid_analysis.csv")
MODEL_PATH = Path("saved_models/earthquake_grid_model.pkl")

YEARS = list(range(2010, 2026))
GRID_SIZE = 0.5

df = pd.read_csv(DATA_PATH)
df["time"] = pd.to_datetime(df["time"], utc=True)
df["year"] = df["time"].dt.year

df["latitude_cell"] = np.floor(
    df["latitude"] / GRID_SIZE
) * GRID_SIZE

df["longitude_cell"] = np.floor(
    df["longitude"] / GRID_SIZE
) * GRID_SIZE

yearly = df.groupby(
    ["latitude_cell", "longitude_cell", "year"]
).size().unstack(fill_value=0)

yearly = yearly.reindex(columns=YEARS, fill_value=0)

summary = pd.DataFrame(index=yearly.index)
summary["total_events"] = yearly.sum(axis=1)
summary["active_years"] = (yearly > 0).sum(axis=1)
summary["busiest_year_events"] = yearly.max(axis=1)
summary["average_events_per_year"] = yearly.mean(axis=1)

summary["busiest_year_share"] = (
    summary["busiest_year_events"] /
    summary["total_events"]
)

summary["persistent_hotspot"] = (
    (summary["total_events"] >= 50) &
    (summary["active_years"] >= 10) &
    (summary["busiest_year_share"] <= 0.25)
)

summary["sequence_influenced"] = (
    (summary["total_events"] >= 30) &
    (summary["busiest_year_share"] >= 0.50)
)

summary = summary.reset_index()
summary.to_csv(OUTPUT_CSV, index=False)

artifact = {
    "grid_size_degrees": GRID_SIZE,
    "analysis_start_year": 2010,
    "analysis_end_year": 2025,
    "persistent_min_events": 50,
    "persistent_min_active_years": 10,
    "persistent_max_busiest_year_share": 0.25,
    "grid": summary
}

MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)

joblib.dump(artifact, MODEL_PATH)

print("EARTHQUAKE HOTSPOT MODEL CREATED")
print("================================")
print("Total earthquake records:", len(df))
print("Geographical cells:", len(summary))
print("Persistent hotspots:", int(summary["persistent_hotspot"].sum()))
print("Sequence-influenced cells:", int(summary["sequence_influenced"].sum()))
print("Model saved:", MODEL_PATH)
print("Grid analysis saved:", OUTPUT_CSV)

print("\nTOP PERSISTENT HOTSPOTS")
print(
    summary[summary["persistent_hotspot"]]
    .sort_values("total_events", ascending=False)
    .head(12)
    .round(3)
    .to_string(index=False)
)
