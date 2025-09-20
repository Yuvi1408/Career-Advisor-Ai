from fastapi import APIRouter, HTTPException
from app.schemas.interview import InterviewRequest
from app.services import llm_service

router = APIRouter()

@router.post("/chat")
async def handle_interview_chat(request: InterviewRequest):
    """Handles a single turn in the interview conversation."""
    try:
        response_text = llm_service.get_interview_response(
            role=request.role,
            location=request.location,
            history=request.history,
            user_message=request.user_message
        )
        return {"role": "model", "parts": response_text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))