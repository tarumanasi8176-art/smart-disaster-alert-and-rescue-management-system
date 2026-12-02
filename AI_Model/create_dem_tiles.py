import json
from pathlib import Path

tiles = [
    (15, 73), (16, 73), (17, 73),
    (18, 72), (18, 73),
    (19, 72), (19, 73),
    (20, 73), (20, 77),
    (21, 74)
]

polygons = []

for lat, lon in tiles:
    ring = [
        [lon, lat],
        [lon + 1, lat],
        [lon + 1, lat + 1],
        [lon, lat + 1],
        [lon, lat]
    ]
    polygons.append([ring])

geojson = {
    "type": "MultiPolygon",
    "coordinates": polygons
}

output = Path(r"C:\Users\LENOVO\OneDrive\Desktop\Final Year Project\smart-disaster-alert-and-rescue-management-system\AI_Model\dataset\raw\maharashtra_landslide_dem_tiles.geojson")

output.write_text(json.dumps(geojson, indent=2), encoding="utf-8")

print("GEOJSON CREATED:", output)
print("TILE AREAS:", len(polygons))
