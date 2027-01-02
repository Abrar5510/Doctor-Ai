"""The caller's API key must go to the provider it belongs to."""
from types import SimpleNamespace

from src.services import ai_assistant


def _settings(use_openrouter=False, openrouter_api_key=None):
    return SimpleNamespace(
        use_openrouter=use_openrouter,
        openrouter_api_key=openrouter_api_key,
        openrouter_model="some/model",
    )


def test_openrouter_key_is_sent_to_openrouter_not_openai(monkeypatch):
    monkeypatch.setattr(ai_assistant, "get_settings", _settings)

    assistant = ai_assistant.AIReasoningAssistant(openrouter_key="users-openrouter-key")

    assert assistant.client.base_url.host == "openrouter.ai"
    assert assistant.client.api_key == "users-openrouter-key"
    assert assistant.model == "some/model"


def test_openai_key_is_sent_to_openai(monkeypatch):
    monkeypatch.setattr(ai_assistant, "get_settings", _settings)

    assistant = ai_assistant.AIReasoningAssistant(api_key="users-openai-key")

    assert assistant.client.base_url.host == "api.openai.com"
    assert assistant.client.api_key == "users-openai-key"


def test_callers_openrouter_key_wins_over_the_servers(monkeypatch):
    monkeypatch.setattr(ai_assistant, "get_settings", lambda: _settings(True, "server-key"))

    assistant = ai_assistant.AIReasoningAssistant(openrouter_key="users-openrouter-key")

    assert assistant.client.api_key == "users-openrouter-key"
