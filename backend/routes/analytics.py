
from flask import Blueprint, jsonify
from services.station_analytics_service import get_station_insight
from services.station_analytics_service import (
    get_station_analytics
)

analytics_bp = Blueprint(
    "analytics",
    __name__
)


@analytics_bp.route(
    "/analytics/stations",
    methods=["GET"]
)
def station_analytics():

    try:
        data = get_station_analytics()

        return jsonify({
            "success": True,
            "total_stations": len(data),
            "stations": data
        }), 200

    except FileNotFoundError as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 404

    except Exception as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 500

@analytics_bp.route(
    "/analytics/station/<station_code>",
    methods=["GET"]
)
def station_insight(station_code):

    try:
        data = get_station_insight(station_code)

        if data is None:
            return jsonify({
                "success": False,
                "error": "No historical records found for this station."
            }), 404

        return jsonify({
            "success": True,
            "insight": data
        }), 200

    except Exception as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 500
