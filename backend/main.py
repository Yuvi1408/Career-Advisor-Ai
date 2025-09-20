from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.endpoints import analysis, interview

app = FastAPI(title="Personalized Career Advisor API")

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analysis.router, prefix="/api/analysis", tags=["Analysis"])
app.include_router(interview.router, prefix="/api/interview", tags=["Interview"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Career Advisor AI API"}