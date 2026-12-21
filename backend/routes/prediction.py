
from flask import Blueprint, request, jsonify
from services.prediction_service import predict_delay, FEATURES

prediction_bp = Blueprint("prediction", __name__)


@prediction_bp.route("/predict", methods=["POST"])
def predict():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "Please send valid JSON input"
        }), 400

    missing_fields = [
        field for field in FEATURES
        if field not in data
    ]

    if missing_fields:
        return jsonify({
            "error": "Missing required fields",
            "missing_fields": missing_fields
        }), 400

    try:
        delay = predict_delay(data)

        if delay > 0:
            status = "Delayed"
        elif delay < 0:
            status = "Early"
        else:
            status = "On Time"

        return jsonify({
            "predicted_delay_minutes": delay,
            "status": status,
            "unit": "minutes"
        }), 200

    except FileNotFoundError as error:
        return jsonify({"error": str(error)}), 503

    except Exception as error:
        return jsonify({
            "error": str(error)
        }), 500
