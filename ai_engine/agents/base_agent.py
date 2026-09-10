"""Base Agent class and AgentResult dataclass for isolated AI execution."""

from __future__ import annotations

from dataclasses import dataclass, asdict
import json
import logging
from datetime import datetime, timezone
from pathlib import Path
import time
from typing import Any

try:
    from ai_engine.config import DEFAULT_CONFIG
    from ai_engine.gemini_client import (
        GeminiResponseError,
        GeminiUnavailableError,
        OllamaResponseError,
        OllamaUnavailableError,
        extract_json_block,
        generate,
    )
except ImportError:
    from config import DEFAULT_CONFIG
    from gemini_client import (
        GeminiResponseError,
        GeminiUnavailableError,
        OllamaResponseError,
        OllamaUnavailableError,
        extract_json_block,
        generate,
    )

logger = logging.getLogger(__name__)

# Determine logs directory relative to ai_engine root
_LOGS_DIR = Path(__file__).resolve().parents[1] / "logs"
_RUNS_LOG_FILE = _LOGS_DIR / "agent_runs.jsonl"


@dataclass
class AgentResult:
    success: bool
    data: dict | list | None
    raw_output: str
    error: str | None
    confidence: float | None
    model_used: str
    latency_ms: int

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


class BaseAgent:
    """Base class for all AI agents providing standardized prompt building,

    retry logic, Ollama invocation, JSON validation, and run logging.
    """

    agent_name: str = "BaseAgent"
    default_model: str | None = None
    temperature: float = 0.3
    num_predict: int = 4096

    def build_prompt(self, input_data: dict[str, Any]) -> tuple[str, str | None]:
        """Subclasses MUST override this method.

        Returns (prompt_text, system_prompt).
        """
        raise NotImplementedError("Subclasses must implement build_prompt")

    def parse_and_validate(
        self, raw_output: str, input_data: dict[str, Any]
    ) -> tuple[bool, Any, str | None, float | None]:
        """Subclasses MUST override or provide validation.

        Returns (is_valid, parsed_data, error_message, confidence).
        """
        try:
            parsed = extract_json_block(raw_output)
            return True, parsed, None, 0.9
        except Exception as exc:
            return False, None, f"JSON parse error: {exc}", 0.0

    def log_run(self, result: AgentResult, input_data: dict[str, Any]) -> None:
        """Append run execution log to agent_runs.jsonl."""
        try:
            _LOGS_DIR.mkdir(parents=True, exist_ok=True)
            log_entry = {
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "agent_name": self.agent_name,
                "input_data": input_data,
                "success": result.success,
                "data": result.data,
                "raw_output": result.raw_output,
                "error": result.error,
                "confidence": result.confidence,
                "model_used": result.model_used,
                "latency_ms": result.latency_ms,
            }
            with open(_RUNS_LOG_FILE, "a", encoding="utf-8") as f:
                f.write(json.dumps(log_entry, ensure_ascii=False) + "\n")
        except Exception as exc:
            logger.warning("Failed to log agent run: %s", exc)

    def run(
        self,
        input_data: dict[str, Any],
        model_override: str | None = None,
    ) -> AgentResult:
        """Execute the agent workflow: build prompt -> call LLM -> validate -> retry if needed -> log -> return AgentResult."""
        start_time = time.perf_counter()

        prompt, system = self.build_prompt(input_data)
        chosen_model = model_override or self.default_model or DEFAULT_CONFIG.model_generation

        max_attempts = 2  # Attempt 1 + 1 retry on malformed/invalid output
        last_raw_output = ""
        last_error = ""
        last_model_used = chosen_model

        for attempt in range(1, max_attempts + 1):
            try:
                raw_output, model_used = generate(
                    prompt,
                    model=chosen_model,
                    system=system,
                    temperature=self.temperature,
                    num_predict=self.num_predict,
                )
                last_raw_output = raw_output
                last_model_used = model_used

                is_valid, parsed_data, err_msg, confidence = self.parse_and_validate(
                    raw_output, input_data
                )
                if is_valid:
                    latency = int((time.perf_counter() - start_time) * 1000)
                    res = AgentResult(
                        success=True,
                        data=parsed_data,
                        raw_output=raw_output,
                        error=None,
                        confidence=confidence,
                        model_used=model_used,
                        latency_ms=latency,
                    )
                    self.log_run(res, input_data)
                    return res

                last_error = err_msg or "Validation failed"
                logger.warning(
                    "[%s] Attempt %d validation failed: %s",
                    self.agent_name,
                    attempt,
                    last_error,
                )

            except OllamaUnavailableError as exc:
                # Immediate failure on Ollama unreachable - no retry
                latency = int((time.perf_counter() - start_time) * 1000)
                res = AgentResult(
                    success=False,
                    data=None,
                    raw_output="",
                    error="ollama unavailable",
                    confidence=None,
                    model_used=chosen_model,
                    latency_ms=latency,
                )
                self.log_run(res, input_data)
                return res

            except OllamaResponseError as exc:
                last_error = str(exc)
                logger.warning("[%s] Attempt %d response error: %s", self.agent_name, attempt, last_error)

            except Exception as exc:
                last_error = f"Unexpected error: {exc}"
                logger.warning("[%s] Attempt %d error: %s", self.agent_name, attempt, last_error)

        latency = int((time.perf_counter() - start_time) * 1000)
        res = AgentResult(
            success=False,
            data=None,
            raw_output=last_raw_output,
            error=last_error or "Agent execution failed",
            confidence=0.0,
            model_used=last_model_used,
            latency_ms=latency,
        )
        self.log_run(res, input_data)
        return res
