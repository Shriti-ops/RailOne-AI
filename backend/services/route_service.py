import pandas as pd
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
DATASET_PATH = PROJECT_ROOT / "ml_model" / "train_routes_delays_Sep2024.csv"

_route_dataset = None


def load_route_dataset():
    global _route_dataset

    if _route_dataset is None:
        if not DATASET_PATH.exists():
            raise FileNotFoundError(f"Route dataset not found: {DATASET_PATH}")

        _route_dataset = pd.read_csv(DATASET_PATH)

        _route_dataset["train"] = pd.to_numeric(
            _route_dataset["train"], errors="coerce"
        )
        _route_dataset["date"] = pd.to_datetime(
            _route_dataset["date"], errors="coerce"
        )
        _route_dataset["arr_delay"] = pd.to_numeric(
            _route_dataset["arr_delay"], errors="coerce"
        )

        _route_dataset["scheduled_time"] = pd.to_datetime(
            _route_dataset["sch_arr"],
            format="%I:%M %p",
            errors="coerce"
        )

        _route_dataset["station"] = (
            _route_dataset["station"].astype(str).str.strip().str.upper()
        )

    return _route_dataset


def get_next_station(train, date, current_station):
    df = load_route_dataset()

    train = int(train)
    date = pd.to_datetime(date).normalize()
    current_station = str(current_station).strip().upper()

    journey = df[
        (df["train"] == train) &
        (df["date"].dt.normalize() == date)
    ].copy()

    if journey.empty:
        return None

    journey = journey.sort_values("scheduled_time").reset_index(drop=True)

    matches = journey.index[
        journey["station"] == current_station
    ].tolist()

    if not matches:
        return None

    current_index = matches[0]
    next_index = current_index + 1

    if next_index >= len(journey):
        return {"message": "This is the final station of the journey."}

    next_row = journey.iloc[next_index]
    next_station = next_row["station"]

    historical = df[df["station"] == next_station]
    historical_delays = historical["arr_delay"].dropna()

    return {
        "train": train,
        "current_station": current_station,
        "next_station": next_station,
        "scheduled_arrival": str(next_row["sch_arr"]),
        "recorded_arrival_delay": (
            float(next_row["arr_delay"])
            if pd.notna(next_row["arr_delay"]) else None
        ),
        "historical_average_delay": (
            round(float(historical_delays.mean()), 2)
            if not historical_delays.empty else None
        ),
        "historical_records": int(len(historical_delays))
    }
