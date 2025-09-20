from pydantic import BaseModel
from typing import Optional

class RoadmapRequest(BaseModel):
    resume_text: str
    user_interests: str
    target_language: Optional[str] = 'en'

class ExplainRequest(BaseModel):
    career_path: str
    target_language: Optional[str] = 'ta'