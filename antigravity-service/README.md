# Antigravity service

Runs one Antigravity agent turn for the BAIhubnet server. The Express route
`POST /api/antigravity/run` starts `run_agent.py` for each request.

## Setup

    python3 -m venv antigravity-service/.venv
    antigravity-service/.venv/bin/pip install -r antigravity-service/requirements.txt
    export ANTIGRAVITY_PYTHON="$PWD/antigravity-service/.venv/bin/python"
    export GEMINI_API_KEY=...   # already used by the rest of the server

## Test the script alone

    echo '{"prompt":"Say hello in one sentence."}' | antigravity-service/.venv/bin/python antigravity-service/run_agent.py

## Limits

- Prompts are capped at 8000 characters, system instructions at 2000.
- Each request has a 120-second timeout and starts a new agent (no session memory).
- Agent tools are not enabled. The SDK denies command execution by default.
- Each call uses Gemini API quota. The route has no per-user limit yet.
