
import pandas as pd
from pathlib import Path

# Locate the main project directory
PROJECT_ROOT = Path(__file__).resolve().parents[2]

# Dataset location
DATASET_PATH = (
    PROJECT_ROOT
    / "ml_model"
    / "railone_master_dataset.csv"
)

# Load dataset only once
_dataset = None


def load_dataset():
    global _dataset

    if _dataset is None:
        if not DATASET_PATH.exists():
            raise FileNotFoundError(
                f"Dataset not found: {DATASET_PATH}"
            )

        _dataset = pd.read_csv(DATASET_PATH)

        _dataset["arr_delay"] = pd.to_numeric(
            _dataset["arr_delay"],
            errors="coerce"
        )

    return _dataset


def get_station_analytics():
    df = load_dataset()

    required_columns = [
        "station",
        "station_code",
        "arr_delay"
    ]

    for column in required_columns:
        if column not in df.columns:
            raise ValueError(
                f"Required column missing: {column}"
            )

    station_data = df.dropna(
        subset=["station_code", "arr_delay"]
    )

    analytics = (
        station_data
        .groupby(["station_code", "station"], as_index=False)
        .agg(
            average_delay=("arr_delay", "mean"),
            maximum_delay=("arr_delay", "max"),
            total_records=("arr_delay", "count"),
            delayed_records=(
                "arr_delay",
                lambda values: (values > 0).sum()
            )
        )
        .sort_values(
            by="average_delay",
            ascending=False
        )
    )

    return analytics.round(2).to_dict(
        orient="records"
    )

def get_station_insight(station_code):

    df = load_dataset()

    # Match the selected station code
    station_code = str(station_code).strip().upper()

    station_data = df[
        df["station_code"].astype(str).str.strip().str.upper()
        == station_code
    ].copy()

    station_data["arr_delay"] = pd.to_numeric(
        station_data["arr_delay"],
        errors="coerce"
    )

    station_data = station_data.dropna(subset=["arr_delay"])

    if station_data.empty:
        return None

    total_records = len(station_data)

    delayed_records = int(
        (station_data["arr_delay"] > 0).sum()
    )

    return {
        "station_code": station_code,
        "station": str(station_data["station"].iloc[0]),
        "average_delay": round(
            float(station_data["arr_delay"].mean()), 2
        ),
        "median_delay": round(
            float(station_data["arr_delay"].median()), 2
        ),
        "maximum_delay": round(
            float(station_data["arr_delay"].max()), 2
        ),
        "total_records": total_records,
        "delayed_records": delayed_records,
        "delayed_percentage": round(
            (delayed_records / total_records) * 100, 2
        )
    }
