
from flask import Flask, render_template
from flask_cors import CORS
from pathlib import Path

from routes.health import health_bp
from routes.prediction import prediction_bp
from routes.analytics import analytics_bp
from routes.route import route_bp


def create_app():

    project_root = Path(__file__).resolve().parents[2]
    frontend_path = project_root / "Frontend" / "src"

    app = Flask(
        __name__,
        template_folder=str(frontend_path),
        static_folder=str(frontend_path),
        static_url_path="/static"
    )

    CORS(app)

    app.register_blueprint(
        health_bp,
        url_prefix="/api"
    )

    app.register_blueprint(
        prediction_bp,
        url_prefix="/api"
    )

    app.register_blueprint(
    analytics_bp,
    url_prefix="/api"
)

    app.register_blueprint(
        route_bp,
        url_prefix="/api"
    )

    @app.route("/")
    def home():
        return render_template("index.html")

    return app
