import pandas as pd
import xarray as xr
from pathlib import Path

base = Path(r"C:\Users\LENOVO\OneDrive\Desktop\Final Year Project\smart-disaster-alert-and-rescue-management-system\AI_Model")
raw = base / "dataset" / "raw"
processed = base / "dataset" / "processed"

events = pd.read_csv(processed / "maharashtra_landslide_candidates_cleaned.csv")
events["ev_date"] = pd.to_datetime(events["ev_date"])

datasets = {}

for year in range(2007, 2018):
    path = raw / f"imd_rainfall_025deg_{year}.nc"
    datasets[year] = xr.open_dataset(path)

results = []

for _, event in events.iterrows():
    date = event["ev_date"]
    ds = datasets[date.year]

    rain = ds["RAINFALL"].sel(
        LATITUDE=event["latitude"],
        LONGITUDE=event["longitude"],
        method="nearest"
    )

    daily = rain.sel(TIME=slice(date - pd.Timedelta(days=30), date)).to_series()
    daily.index = pd.to_datetime(daily.index)

    results.append({
        "ev_id": event["ev_id"],
        "ev_date": date.date(),
        "rain_event_day_mm": daily.get(date, float("nan")),
        "rain_previous_3_days_mm": daily.loc[
            (daily.index >= date - pd.Timedelta(days=3)) &
            (daily.index < date)
        ].sum(min_count=1),
        "rain_previous_7_days_mm": daily.loc[
            (daily.index >= date - pd.Timedelta(days=7)) &
            (daily.index < date)
        ].sum(min_count=1),
        "rain_previous_15_days_mm": daily.loc[
            (daily.index >= date - pd.Timedelta(days=15)) &
            (daily.index < date)
        ].sum(min_count=1),
        "rain_previous_30_days_mm": daily.loc[
            (daily.index >= date - pd.Timedelta(days=30)) &
            (daily.index < date)
        ].sum(min_count=1)
    })

for ds in datasets.values():
    ds.close()

output = processed / "maharashtra_landslide_rainfall_features.csv"
pd.DataFrame(results).to_csv(output, index=False)

print("EVENTS PROCESSED:", len(results))
print("OUTPUT:", output)
print(pd.DataFrame(results).head(10).to_string(index=False))
