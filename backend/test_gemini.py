import os
import google.generativeai as genai
from dotenv import load_dotenv

print("--- Starting Gemini Model Availability Test ---")

# 1. Load environment variables
load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    print("\n[FATAL ERROR] GOOGLE_API_KEY not found in .env file.")
else:
    print("\n[SUCCESS] .env file loaded and API key was found.")
    
    try:
        # 2. Configure the API key
        print("--- Configuring API key... ---")
        genai.configure(api_key=api_key)
        
        # 3. List all available models
        print("--- Requesting list of available models from Google... ---")
        
        model_list = []
        for m in genai.list_models():
          # Check if the model supports the 'generateContent' method
          if 'generateContent' in m.supported_generation_methods:
            model_list.append(m.name)

        print("\n[SUCCESS] Found models that support 'generateContent':")
        print("-----------------------------------------------------")
        for model_name in model_list:
            print(model_name)
        print("-----------------------------------------------------")
        print("\nACTION: Please copy one of the model names from the list above (e.g., 'models/gemini-1.5-pro-latest') and update your code.")


    except Exception as e:
        print(f"\n[FATAL ERROR] An error occurred while trying to list the models.")
        print("The specific error is:", e)

print("\n--- Test Finished ---")