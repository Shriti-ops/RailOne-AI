import joblib
import pandas as pd
from pathlib import Path

# Locate the saved model from the RailOne project root
BASE_DIR = Path(__file__).resolve().parents[2]

MODEL_PATH = (
    BASE_DIR
    / "ml_model"
    / "ml_model"
    / "models"
    / "random_forest_delay_pipeline.pkl"
)

FEATURES = [
    "train",
    "station_code",
    "weekday",
    "is_weekend",
    "scheduled_arrival_hour",
    "scheduled_departure_hour",
    "scheduled_arrival_minutes",
    "scheduled_departure_minutes",
    "station_sequence",
    "previous_station_delay"
]

_model = None


def load_model():
    global _model

    if _model is None:
        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                f"Model file not found: {MODEL_PATH}"
            )

        _model = joblib.load(MODEL_PATH)

    return _model


def predict_delay(input_data):
    model = load_model()

    input_df = pd.DataFrame(
        [input_data],
        columns=FEATURES
    )

    prediction = model.predict(input_df)

    return round(float(prediction[0]), 2)
