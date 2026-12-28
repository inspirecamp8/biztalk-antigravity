from typing import Literal
from pydantic import BaseModel, field_validator

TargetAudience = Literal["boss", "colleague", "client", "team"]


class ConvertRequest(BaseModel):
    text: str
    target_audience: TargetAudience

    @field_validator("text")
    @classmethod
    def validate_text_not_empty(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("text 필드는 비어 있을 수 없습니다.")
        return value


class ConvertResponse(BaseModel):
    converted_text: str
    target_audience: TargetAudience
    original_text: str
