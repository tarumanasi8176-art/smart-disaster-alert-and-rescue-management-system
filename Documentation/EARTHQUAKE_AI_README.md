# Earthquake AI Module

## 1. Module Overview

AI-Based Earthquake Hotspot Detection and Severity Assessment.

This module analyses historical earthquake activity and assesses the
magnitude and depth of an earthquake event. It does not predict the
exact time, location, or magnitude of future earthquakes.

## 2. Data Source

- Source: USGS Earthquake Catalog / FDSN Event Web Service
- Period: 1 January 2010 to 31 December 2025
- Geographic bounds:
  - Latitude: 5 to 38 degrees
  - Longitude: 67 to 98 degrees
- Minimum magnitude queried: 2.5
- Total records: 9,245
- Geographic scope: India and surrounding seismic regions.
- Dataset: AI_Model/dataset/raw/india_earthquakes_2010_2025.csv

The geographic bounds include neighbouring countries and offshore
regions. This is not an India-only dataset.

## 3. Historical Hotspot Analysis

A geographical grid method is used with cells measuring 0.5 x 0.5
degrees.

Each cell is evaluated using:
- Total historical earthquake events.
- Number of active years from 2010 to 2025.
- Share of events occurring in its busiest year.

Persistent hotspot criteria:
- At least 50 events.
- Activity in at least 10 different years.
- Busiest year accounts for no more than 25% of events.

Sequence-influenced cells are separately flagged when:
- At least 30 events are recorded.
- At least 50% occur in one year.

Results:
- Total geographical cells: 1,195
- Persistent hotspot cells: 11
- Sequence-influenced cells: 12

These are analytical classifications, not official seismic hazard
zones or predictions of future earthquakes.

## 4. Model Files

- earthquake_model.py: Builds the grid analysis and saves the model.
- saved_models/earthquake_grid_model.pkl: Saved grid model artifact.
- dataset/processed/earthquake_grid_analysis.csv: Grid-level results.
- earthquake_api.py: Loads the saved artifact and provides the
  earthquake analysis function.

## 5. API Function

Function:
analyze_earthquake(latitude, longitude, magnitude, depth_km)

Returns:
- Input location, magnitude and depth.
- Magnitude-based severity category.
- Depth category.
- Historical activity in the corresponding grid cell.
- Persistent hotspot and sequence-influence indicators.
- Analysis period, method and limitations.

Magnitude categories:
- Below 3.0: MICRO
- 3.0 to below 4.0: MINOR
- 4.0 to below 5.0: LIGHT
- 5.0 to below 6.0: MODERATE
- 6.0 to below 7.0: STRONG
- 7.0 and above: MAJOR

Depth categories:
- Up to 70 km: SHALLOW
- Above 70 km to 300 km: INTERMEDIATE
- Above 300 km: DEEP

These are broad descriptive categories, not damage predictions or
official public-warning levels.

## 6. Validation

The API was tested with:
- Hindu Kush region.
- Nicobar region.
- Nepal region.
- Pune region.
- Invalid latitude.
- Invalid longitude.
- Negative depth.
- Non-numeric input.

All recorded validation tests passed.

## 7. Limitations

- The module does not predict future earthquake occurrence, time,
  location or magnitude.
- Historical event concentration does not establish future risk.
- Earthquake magnitude scales in the dataset are not all identical.
- The grid resolution is 0.5 degrees; geographical cell dimensions
  vary with latitude.
- A cell with no records means no records were found in this dataset,
  not that earthquakes cannot occur there.
- Actual earthquake impact depends on many factors, including depth,
  distance, ground conditions, population and building construction.
- The API analyses supplied event data; it does not fetch live USGS
  events or sensor readings.

## 8. Backend Integration

The Python function can be imported by the backend:

from earthquake_api import analyze_earthquake

result = analyze_earthquake(
    latitude=36.7,
    longitude=71.2,
    magnitude=5.5,
    depth_km=20
)

The backend developer must implement the required HTTP endpoint,
input handling and integration with the project frontend.

## 9. Rebuilding the Model

From the AI_Model directory, run:

python earthquake_model.py

This regenerates the saved grid model and processed grid analysis.
