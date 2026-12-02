import pandas as pd
from pathlib import Path

base = Path(r"C:\Users\LENOVO\OneDrive\Desktop\Final Year Project\smart-disaster-alert-and-rescue-management-system\AI_Model")
p = base / "dataset" / "processed"

events = pd.read_csv(p / "maharashtra_landslide_candidates_cleaned.csv")
rain = pd.read_csv(p / "maharashtra_landslide_rainfall_features.csv")
terrain = pd.read_csv(p / "maharashtra_landslide_terrain_features.csv")

for df in [events, rain, terrain]:
    df["ev_id"] = df["ev_id"].astype(str).str.replace(",", "", regex=False).str.strip()

combined = events.merge(rain, on="ev_id", validate="one_to_one")
combined = combined.merge(terrain, on="ev_id", validate="one_to_one")

output = p / "maharashtra_landslide_combined_dataset.csv"
combined.to_csv(output, index=False)

print("COMBINED ROWS:", len(combined))
print("COMBINED COLUMNS:", len(combined.columns))
print("MISSING VALUES IN NEW FEATURES:")
print(combined[[
    "rain_event_day_mm",
    "rain_previous_3_days_mm",
    "rain_previous_7_days_mm",
    "rain_previous_15_days_mm",
    "rain_previous_30_days_mm",
    "elevation_m",
    "slope_degrees"
]].isna().sum().to_string())
print("OUTPUT:", output)
