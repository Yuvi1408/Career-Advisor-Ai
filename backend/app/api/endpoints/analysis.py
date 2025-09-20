from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from app.services import parsing_service, llm_service, translation_service
from app.schemas.analysis import RoadmapRequest, ExplainRequest

router = APIRouter()

@router.post("/parse-resume")
async def parse_resume(file: UploadFile = File(...)):
    if file.content_type != 'application/pdf':
        raise HTTPException(status_code=400, detail="Only PDF files are allowed.")
    content = await file.read()
    text = parsing_service.extract_text_from_pdf(content)
    if not text:
        raise HTTPException(status_code=500, detail="Could not extract text from PDF.")
    return {"resume_text": text}

@router.post("/generate-roadmap")
async def generate_roadmap(request: RoadmapRequest):
    ai_response = llm_service.generate_roadmap_from_text(
        resume_text=request.resume_text,
        interests=request.user_interests
    )
    if "error" in ai_response:
        raise HTTPException(status_code=500, detail=ai_response["error"])
    return ai_response

@router.post("/explain-career")
async def explain_career(request: ExplainRequest):
    explanation = llm_service.explain_career_for_parents(request.career_path)
    translated_explanation = translation_service.translate_text(
        explanation,
        request.target_language
    )
    return {"explanation": translated_explanation}