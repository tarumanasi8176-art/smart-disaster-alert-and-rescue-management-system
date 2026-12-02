# Landslide AI Module

## 1. Overview
An experimental rainfall and terrain screening module for Maharashtra using real historical landslide records and geographical data.

## 2. Data Sources
- NASA Global Landslide Catalog: historical landslide event candidates.
- IMD Pune: 0.25-degree daily gridded rainfall data (2007–2017).
- Copernicus GLO-30 DEM: elevation data and derived slope estimates.

## 3. Dataset
- 76 Maharashtra candidate event records.
- Rainfall features: event day, previous 3, 7, 15 and 30 days.
- Terrain features: elevation and approximate slope.

## 4. API
File: landslide_api.py

Function: assess_landslide_risk()

Inputs:
- rain_event_day_mm
- rain_previous_3_days_mm
- rain_previous_7_days_mm
- slope_degrees
- elevation_m

Outputs:
- Rainfall intensity category.
- Rainfall measurements.
- Terrain description.
- Experimental-use warning.

## 5. Limitations
- Historical inventory is small and requires further verification.
- Reliable non-landslide samples are unavailable.
- Rainfall values represent grid-cell estimates, not exact site measurements.
- Terrain slope is approximate.
- This module is not a validated landslide prediction model or an official warning system.
- IMD rainfall categories describe rainfall intensity, not guaranteed landslide-trigger thresholds.

## 6. Status
Standalone experimental Landslide AI screening module implemented and tested using a historical dataset record.
