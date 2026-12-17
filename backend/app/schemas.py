"""Pydantic schemas — request/response contract (PRODUCT_SPEC §41)."""
from __future__ import annotations

import re
from typing import Literal

from pydantic import BaseModel, Field, field_validator

# Emotional vocabulary — must stay in sync with src/domain/constants/emotions.ts
EmotionCategory = Literal[
    "neutral", "happiness", "excitement", "contentment", "pride", "sadness",
    "anxiety", "frustration", "anger", "nostalgia", "loneliness",
    "tiredness", "surprise", "affection", "hope", "confusion",
]

EMOTION_CATEGORIES = list(EmotionCategory.__args__)

# The 16 mascot expressions the frontend can render
MascotExpression = Literal[
    "angry", "anxious", "concerned", "curious", "excited", "frustrated",
    "happy", "laughing", "neutral-listening", "pissed", "proud", "shock",
    "side-peeking", "sleepy", "welcome-peeking", "wink",
]
MASCOT_EXPRESSIONS = list(MascotExpression.__args__)

HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")


def _check_hex(v: str) -> str:
    if not HEX_RE.match(v):
        raise ValueError("palette colors must be #RRGGBB")
    return v.upper()


class CompanionOut(BaseModel):
    expression: MascotExpression = "neutral-listening"
    message: str | None = Field(default=None, max_length=90)
    shouldSpeak: bool = False


class PaletteOut(BaseModel):
    background: str
    paper: str
    accent: str
    highlight: str

    _v = field_validator("background", "paper", "accent", "highlight")(_check_hex)


class AnalyzeRequest(BaseModel):
    requestId: str = Field(min_length=6, max_length=80)
    contentRevision: int = Field(ge=0)
    text: str = Field(min_length=1, max_length=12000)
    contextSummary: str | None = Field(default=None, max_length=2000)
    previousMood: EmotionCategory | None = None
    expressions: list[MascotExpression] = Field(default_factory=list)
    templateId: str = Field(default="adaptive-diary", max_length=40)
    writingMode: Literal["adaptive", "my-color", "static", "adaptive-template"] = "adaptive"
    language: str | None = Field(default=None, max_length=20)

    @field_validator("text")
    @classmethod
    def _nonempty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("text must not be blank")
        return v


class AnalyzeResponse(BaseModel):
    requestId: str
    contentRevision: int
    emotions: dict[EmotionCategory, float] = Field(default_factory=dict)
    dominantMood: EmotionCategory = "neutral"
    currentMood: EmotionCategory | None = None
    confidence: float = Field(default=0.0, ge=0.0, le=1.0)
    companion: CompanionOut = Field(default_factory=CompanionOut)
    palette: PaletteOut | None = None

    @field_validator("emotions")
    @classmethod
    def _weights(cls, v: dict[str, float]) -> dict[str, float]:
        for k, val in v.items():
            if k not in EMOTION_CATEGORIES:
                raise ValueError(f"unknown emotion: {k}")
            if not (0.0 <= val <= 1.0):
                raise ValueError("emotion weights must be within [0,1]")
        return v


class GuestSessionResponse(BaseModel):
    token: str
    expiresAt: str
