import os
from pathlib import Path


class Config:
    API_PREFIX = "/api/v1"
    CONTENT_DIR = Path(__file__).resolve().parent / "data"
    SERVICE_NAME = "resume-api"
    SERVICE_VERSION = "1.0.0"
    JSON_AS_ASCII = False
    HOST = os.getenv("FLASK_HOST", "0.0.0.0")
    PORT = int(os.getenv("FLASK_PORT", "5000"))
    DEBUG = os.getenv("FLASK_DEBUG", "false").lower() == "true"
