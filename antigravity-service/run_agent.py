#!/usr/bin/env python3
"""Run one Antigravity agent turn for the BAIhubnet server.

Reads JSON on stdin, writes one JSON object on stdout.
  stdin:  {"prompt": "...", "system_instructions": "..."}   (system_instructions optional)
  stdout: {"ok": true, "text": "..."}   or   {"ok": false, "error": "..."}

Needs: pip install -r antigravity-service/requirements.txt and GEMINI_API_KEY set.
The prompt is data. It is never passed through a shell, and no agent tools are enabled.
"""
import asyncio
import json
import os
import sys

MAX_PROMPT = 8000
MAX_SYSTEM = 2000


def emit(ok, **fields):
    print(json.dumps({"ok": ok, **fields}))
    return 0 if ok else 1


async def run_turn(prompt, system):
    from google.antigravity import Agent, LocalAgentConfig

    config = LocalAgentConfig(system_instructions=system) if system else LocalAgentConfig()
    async with Agent(config) as agent:
        response = await agent.chat(prompt)
        return await response.text()


def main():
    try:
        req = json.load(sys.stdin)
    except json.JSONDecodeError:
        return emit(False, error="stdin is not valid JSON")
    if not isinstance(req, dict):
        return emit(False, error="stdin must be a JSON object")

    prompt = req.get("prompt")
    system = req.get("system_instructions") or ""
    if not isinstance(prompt, str) or not prompt.strip():
        return emit(False, error="prompt is required")
    if len(prompt) > MAX_PROMPT:
        return emit(False, error=f"prompt is over {MAX_PROMPT} characters")
    if not isinstance(system, str) or len(system) > MAX_SYSTEM:
        return emit(False, error=f"system_instructions must be text, {MAX_SYSTEM} characters at most")

    key = os.environ.get("GEMINI_API_KEY", "")
    if not key:
        return emit(False, error="GEMINI_API_KEY is not set on the server")

    try:
        text = asyncio.run(run_turn(prompt, system))
    except ImportError:
        return emit(False, error="google-antigravity is not installed. Run: pip install -r antigravity-service/requirements.txt")
    except Exception as exc:  # report the type and a redacted message, never the key
        detail = str(exc).replace(key, "[redacted]")[:300]
        return emit(False, error=f"agent failed ({type(exc).__name__}): {detail}")
    return emit(True, text=text)


if __name__ == "__main__":
    sys.exit(main())
