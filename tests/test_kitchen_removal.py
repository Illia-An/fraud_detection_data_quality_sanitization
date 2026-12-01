"""Regression coverage for removal of the Kitchen TTS endpoint."""

from __future__ import annotations

import pytest
from fastapi.testclient import TestClient


def test_kitchen_endpoint_is_absent_from_openapi_and_returns_404(
    monkeypatch: pytest.MonkeyPatch,
    tmp_path,
) -> None:
    dist = tmp_path / "dist"
    dist.mkdir()
    (dist / "index.html").write_text("<html>spa</html>", encoding="utf-8")
    monkeypatch.setenv("FRONTEND_DIST_DIR", str(dist))
    monkeypatch.setenv("ENABLE_DOCS", "1")
    monkeypatch.setenv("API_KEY", "")

    from backend.main import create_app

    app = create_app()
    path = "/api/v1/tts-kitchen/before-after"

    openapi = app.openapi()
    assert path not in openapi["paths"]
    assert "KitchenBeforeAfterResponse" not in openapi["components"]["schemas"]

    response = TestClient(app).get(path)
    assert response.status_code == 404
