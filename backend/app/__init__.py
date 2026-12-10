from flask import Flask

from app.config import Config
from app.repositories.content_repository import ContentRepository
from app.routes.health import health_bp
from app.routes.profile import profile_bp
from app.routes.projects import projects_bp
from app.services.content_service import ContentService


def create_app(test_config=None):
    app = Flask(__name__)
    app.config.from_object(Config)
    if test_config:
        app.config.update(test_config)

    repository = ContentRepository(app.config["CONTENT_DIR"])
    app.extensions["content_service"] = ContentService(repository)
    prefix = app.config["API_PREFIX"]
    app.register_blueprint(health_bp, url_prefix=prefix)
    app.register_blueprint(profile_bp, url_prefix=prefix)
    app.register_blueprint(projects_bp, url_prefix=prefix)
    return app
