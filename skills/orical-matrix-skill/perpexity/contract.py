"""Oracle Skill Matrix: response contract (JSON schema + semantic rules).

The model is asked to return JSON matching OracleResponse. Gemini's
response_schema enforces *shape*; the validators below enforce *meaning*
(cross-field rules the schema language can't express).
"""
from __future__ import annotations

from enum import Enum
from pathlib import PurePosixPath
from typing import Optional

from pydantic import BaseModel, Field, field_validator, model_validator


class Status(str, Enum):
    SUCCESS = "SUCCESS"
    NEEDS_CLARIFICATION = "NEEDS_CLARIFICATION"
    VALIDATION_FAILED = "VALIDATION_FAILED"


class FileChange(BaseModel):
    path: str = Field(description="Repo-relative POSIX path of the file to write.")
    language: str = Field(description="Language tag, e.g. 'python'.")
    content: str = Field(description="Full new file content (not a diff).")

    @field_validator("path")
    @classmethod
    def safe_relative_path(cls, v: str) -> str:
        p = PurePosixPath(v)
        if p.is_absolute() or ".." in p.parts or v.strip() == "" or "\\" in v:
            raise ValueError(f"unsafe path: {v!r}")
        return str(p)


class OracleResponse(BaseModel):
    vision: str = Field(description="Plain-language summary of the intended change.")
    status: Status
    changes: list[FileChange] = Field(default_factory=list)
    clarification_question: Optional[str] = None
    failure_reason: Optional[str] = None

    @field_validator("vision")
    @classmethod
    def vision_is_descriptive(cls, v: str) -> str:
        if len(v.strip()) < 20:
            raise ValueError("vision must contain descriptive text (>= 20 chars)")
        return v.strip()

    @model_validator(mode="after")
    def status_rules(self) -> "OracleResponse":
        s = self.status
        if s is Status.SUCCESS:
            if not self.changes:
                raise ValueError("SUCCESS requires at least one change")
            if self.clarification_question or self.failure_reason:
                raise ValueError("SUCCESS must not carry a question or failure reason")
        elif s is Status.NEEDS_CLARIFICATION:
            if not (self.clarification_question or "").strip():
                raise ValueError("NEEDS_CLARIFICATION requires clarification_question")
            if self.changes:
                raise ValueError("NEEDS_CLARIFICATION must not include changes")
        elif s is Status.VALIDATION_FAILED:
            if not (self.failure_reason or "").strip():
                raise ValueError("VALIDATION_FAILED requires failure_reason")
            if self.changes:
                raise ValueError("VALIDATION_FAILED must not include changes")
        paths = [c.path for c in self.changes]
        if len(paths) != len(set(paths)):
            raise ValueError("duplicate paths in changes")
        return self


def json_schema() -> dict:
    """Plain JSON Schema, for docs or non-Gemini models."""
    return OracleResponse.model_json_schema()
