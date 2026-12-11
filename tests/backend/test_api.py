import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).parents[2] / "backend"))

from app import create_app


@pytest.fixture
def client():
    app = create_app({"TESTING": True})
    return app.test_client()


def test_health(client):
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    payload = response.get_json()
    assert payload["success"] is True
    assert payload["data"]["status"] == "ok"


def test_profile_returns_public_contact_only(client):
    response = client.get("/api/v1/profile?locale=zh-CN")
    assert response.status_code == 200
    data = response.get_json()["data"]
    assert data["contact"]["email"] == "hao.miao@cumt.edu.cn"
    assert data["contact"]["repository"] == "https://gitee.com/miaohao29/resume.git"
    assert "phone" not in data["contact"]
    assert "18361273710" not in response.get_data(as_text=True)


def test_projects_returns_all_projects(client):
    response = client.get("/api/v1/projects?locale=zh-CN")
    assert response.status_code == 200
    projects = response.get_json()["data"]
    assert len(projects) == 15
    assert {project["id"] for project in projects} == {
        "vla-post-training", "robot-agent", "xr-teleoperation",
        "risk-strategy-system", "risk-model-lifecycle", "residual-value-model",
        "residual-value-management", "ifrs9-provisioning", "ifrs9-system",
        "fuzzy-matching", "variable-derivation", "multimodal-risk-control",
        "risk-monitoring-analytics", "intelligent-proofreading", "agent-platform",
    }


def test_project_detail_returns_not_found(client):
    response = client.get("/api/v1/projects/missing?locale=zh-CN")
    assert response.status_code == 404
    assert response.get_json()["error"]["code"] == "PROJECT_NOT_FOUND"


def test_project_detail_has_consistent_fields_and_english_content(client):
    response = client.get("/api/v1/projects/agent-platform?locale=en-US")
    assert response.status_code == 200
    project = response.get_json()["data"]
    assert project["title"] == "TMSR Agent Platform"
    assert {"id", "title", "category", "type", "featured", "background", "problem", "responsibilities", "technologies", "architecture", "highlights", "outcomes", "source_evidence"} <= project.keys()
