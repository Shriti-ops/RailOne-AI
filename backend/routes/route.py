
from flask import Blueprint, request, jsonify

from services.route_service import get_next_station

route_bp = Blueprint("route", __name__)


@route_bp.route("/route/next-station", methods=["GET"])
def next_station():

    try:
        train = request.args.get("train")
        date = request.args.get("date")
        current_station = request.args.get("current_station")

        if not train or not date or not current_station:
            return jsonify({
                "success": False,
                "error": "Train, date and current_station are required."
            }), 400

        data = get_next_station(
            train,
            date,
            current_station
        )

        if data is None:
            return jsonify({
                "success": False,
                "error": "Train route or current station not found."
            }), 404

        return jsonify({
            "success": True,
            "route": data
        }), 200

    except Exception as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 500
