import pandas as pd
import numpy as np
import rasterio
from rasterio.windows import Window
from pathlib import Path
import math

base = Path(r"C:\Users\LENOVO\OneDrive\Desktop\Final Year Project\smart-disaster-alert-and-rescue-management-system\AI_Model")
raw = base / "dataset" / "raw"
processed = base / "dataset" / "processed"

events = pd.read_csv(processed / "maharashtra_landslide_candidates_cleaned.csv")

files = list(raw.glob("Copernicus_DSM_*.tif"))
datasets = [rasterio.open(f) for f in files]

results = []

for _, event in events.iterrows():
    lon = float(event["longitude"])
    lat = float(event["latitude"])

    ds = next(
        (d for d in datasets
         if d.bounds.left <= lon <= d.bounds.right
         and d.bounds.bottom <= lat <= d.bounds.top),
        None
    )

    if ds is None:
        results.append({
            "ev_id": event["ev_id"],
            "elevation_m": np.nan,
            "slope_degrees": np.nan
        })
        continue

    row, col = ds.index(lon, lat)

    window = Window(col - 1, row - 1, 3, 3)
    data = ds.read(1, window=window, boundless=True, masked=True)
    values = np.asarray(data.filled(np.nan), dtype=float)

    elevation = values[1, 1]

    slope = np.nan

    if np.isfinite(values).all():
        dx = abs(ds.transform.a) * 111320 * math.cos(math.radians(lat))
        dy = abs(ds.transform.e) * 110574

        dzdx = (values[1, 2] - values[1, 0]) / (2 * dx)
        dzdy = (values[2, 1] - values[0, 1]) / (2 * dy)

        slope = math.degrees(math.atan(math.sqrt(dzdx**2 + dzdy**2)))

    results.append({
        "ev_id": event["ev_id"],
        "elevation_m": elevation,
        "slope_degrees": slope
    })

for ds in datasets:
    ds.close()

output = processed / "maharashtra_landslide_terrain_features.csv"
result = pd.DataFrame(results)
result.to_csv(output, index=False)

print("EVENTS PROCESSED:", len(result))
print("MISSING ELEVATION:", result["elevation_m"].isna().sum())
print("MISSING SLOPE:", result["slope_degrees"].isna().sum())
print("OUTPUT:", output)
print(result.head(10).round(2).to_string(index=False))
