from flask import Blueprint, current_app, request

from app.schemas.response import error_response, success_response


projects_bp = Blueprint("projects", __name__)


@projects_bp.get("/projects")
def projects():
    service = current_app.extensions["content_service"]
    return success_response(service.get_projects(
        request.args.get("locale", "zh-CN"),
        request.args.get("category"),
        request.args.get("featured"),
    ))


@projects_bp.get("/projects/<project_id>")
def project_detail(project_id):
    service = current_app.extensions["content_service"]
    project = service.get_project(project_id, request.args.get("locale", "zh-CN"))
    if project is None:
        return error_response("PROJECT_NOT_FOUND", "Project was not found.", 404)
    return success_response(project)
