from flask import Blueprint, current_app

from app.schemas.response import success_response


health_bp = Blueprint("health", __name__)


@health_bp.get("/health")
def health():
    return success_response({
        "status": "ok",
        "service": current_app.config["SERVICE_NAME"],
        "version": current_app.config["SERVICE_VERSION"],
    })
