
import pandas as pd
from pathlib import Path

# Project folders
BASE_DIR = Path(__file__).resolve().parent

RAW_FILE = BASE_DIR / "dataset" / "raw" / "fire_data.csv"
PROCESSED_FOLDER = BASE_DIR / "dataset" / "processed"
OUTPUT_FILE = PROCESSED_FOLDER / "fire_data_processed.csv"


def preprocess_fire_data():

    print("Starting Fire Dataset Preprocessing...")

    # Check whether the original dataset exists
    if not RAW_FILE.exists():
        raise FileNotFoundError(
            f"Dataset not found: {RAW_FILE}"
        )

    # Load real NASA FIRMS dataset
    df = pd.read_csv(RAW_FILE)

    print("Original dataset shape:", df.shape)

    # Check required columns
    required_columns = [
        "latitude",
        "longitude",
        "brightness",
        "scan",
        "track",
        "acq_date",
        "acq_time",
        "confidence",
        "bright_t31",
        "frp",
        "daynight",
        "type"
    ]

    missing_columns = [
        col for col in required_columns
        if col not in df.columns
    ]

    if missing_columns:
        raise ValueError(
            f"Missing columns: {missing_columns}"
        )

    # Keep presumed vegetation fire detections only
    df = df[df["type"] == 0].copy()

    # Convert numerical columns
    numeric_columns = [
        "latitude",
        "longitude",
        "brightness",
        "scan",
        "track",
        "bright_t31",
        "frp"
    ]

    for col in numeric_columns:
        df[col] = pd.to_numeric(
            df[col], errors="coerce"
        )

    # Convert acquisition date
    df["acq_date"] = pd.to_datetime(
        df["acq_date"], errors="coerce"
    )

    # Remove rows with missing required values
    df = df.dropna(
        subset=numeric_columns + ["acq_date", "confidence"]
    )

    # Keep valid geographic coordinates
    df = df[
        df["latitude"].between(-90, 90)
        & df["longitude"].between(-180, 180)
    ]

    # Keep valid FRP values
    df = df[df["frp"] >= 0]

    # Normalize confidence and day/night text
    df["confidence"] = (
        df["confidence"].astype(str).str.lower()
    )

    df["daynight"] = (
        df["daynight"].astype(str).str.upper()
    )

    # Create processed folder if it does not exist
    PROCESSED_FOLDER.mkdir(
        parents=True, exist_ok=True
    )

    # Save processed dataset
    df.to_csv(OUTPUT_FILE, index=False)

    print("\nPreprocessing completed successfully!")
    print("Processed dataset shape:", df.shape)
    print("Saved file:", OUTPUT_FILE)


if __name__ == "__main__":
    preprocess_fire_data()
