import google.generativeai as genai
from app.core.config import GOOGLE_API_KEY
import json
import re # For robust JSON parsing

# Configure the Generative AI model with your API key
genai.configure(api_key=GOOGLE_API_KEY)

# These safety settings reduce the chance of the model blocking a response.
# This is useful for hackathons where diverse inputs (like resumes) are common.
safety_settings=[
    {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_NONE"},
    {"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "BLOCK_NONE"},
    {"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "BLOCK_NONE"},
    {"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "BLOCK_NONE"},
]

# Initialize the model with the CORRECT and AVAILABLE name from your list
model = genai.GenerativeModel('models/gemini-1.5-flash-latest', safety_settings=safety_settings)

def generate_roadmap_from_text(resume_text: str, interests: str) -> dict:
    """
    Generates a career roadmap using Gemini Pro with robust JSON parsing.
    """
    prompt = f"""
    Act as an expert-level AI Career Strategist based in India. Your user is a student from Tiruchirappalli, Tamil Nadu, with a resume dated September 2025.
    Analyze the following resume text and user interests to provide a comprehensive and personalized career advisory.

    **Resume Text:**
    ---
    {resume_text}
    ---

    **User Interests:**
    ---
    {interests}
    ---

    **Output Format:**
    Provide your response as a single, valid JSON object. Do not include any text or markdown formatting before or after the JSON.
    {{
        "inferred_skills": [{{ "skill": "string", "proficiency": "string" }}],
        "career_paths": [{{ "title": "string", "description": "string", "is_primary": boolean }}],
        "primary_path_analysis": {{
            "skill_gaps": ["string"],
            "learning_roadmap": [{{ "step": integer, "action": "string", "resources": "string" }}],
            "project_suggestion": {{ "title": "string", "description": "string" }}
        }},
        "resume_improvements": ["string"]
    }}
    """
    try:
        response = model.generate_content(prompt)
        # Use regex to find the JSON block within the response text, ignoring other text
        json_match = re.search(r'\{.*\}', response.text, re.DOTALL)
        if not json_match:
            print("ERROR: No JSON object found in the AI response.")
            return {"error": "Failed to parse AI response: No JSON found."}
        return json.loads(json_match.group(0))
    except Exception as e:
        print(f"An unexpected error occurred in generate_roadmap_from_text: {e}")
        return {"error": "An unexpected error occurred on the backend."}


def explain_career_for_parents(career_path: str) -> str:
    """
    Generates a simple explanation of a career path for a non-technical audience.
    """
    prompt = f"""
    Explain the career path of a '{career_path}' to a parent in Tiruchirappalli, Tamil Nadu.
    Write in simple, encouraging, and respectful language. Use an analogy.
    Emphasize job stability, future growth, and the value the role brings. Keep it concise.
    """
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        print(f"An unexpected error occurred in explain_career_for_parents: {e}")
        return "Sorry, I couldn't generate an explanation at this time."


def get_interview_response(role: str, location: str, history: list, user_message: str) -> str:
    """
    Manages the conversational logic for a mock interview using Gemini Pro.
    """
    full_history = []
    for message in history:
        full_history.append({"role": message['role'], "parts": [message['parts']]})

    if not history:
        initial_prompt = f"""
        You are an expert technical interviewer for a '{role}' position in '{location}'. 
        Your persona is professional, sharp, but encouraging. Start by introducing yourself and asking the first question.
        Ask a mix of behavioral, technical, and role-specific questions. Probe for detail.
        After 5-6 questions, provide constructive feedback and end the interview.
        """
        full_history.append({"role": "user", "parts": [initial_prompt]})
        full_history.append({"role": "user", "parts": [user_message]})
    else:
        full_history.append({"role": "user", "parts": [user_message]})

    try:
        # We use start_chat for conversational continuity
        chat_session = model.start_chat(history=full_history[:-1])
        response = chat_session.send_message(full_history[-1]['parts'][0])
        return response.text
    except Exception as e:
        print(f"An unexpected error occurred in get_interview_response: {e}")
        return "I'm sorry, I encountered an issue. Could you please repeat your answer?"