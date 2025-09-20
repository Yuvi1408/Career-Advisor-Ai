from pydantic import BaseModel
from typing import List

class InterviewMessage(BaseModel):
    role: str  # "user" or "model"
    parts: str

class InterviewRequest(BaseModel):
    role: str
    location: str
    history: List[InterviewMessage]
    user_message: str