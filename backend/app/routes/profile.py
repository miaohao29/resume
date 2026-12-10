from flask import Blueprint, current_app, request

from app.schemas.response import success_response


profile_bp = Blueprint("profile", __name__)


@profile_bp.get("/profile")
def profile():
    service = current_app.extensions["content_service"]
    return success_response(service.get_profile(request.args.get("locale", "zh-CN")))
