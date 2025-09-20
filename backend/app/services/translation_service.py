from googletrans import Translator

def translate_text(text: str, dest_language: str) -> str:
    """Translates text to the destination language."""
    if not text or not dest_language or dest_language == 'en':
        return text
    try:
        translator = Translator()
        translated = translator.translate(text, dest=dest_language)
        return translated.text
    except Exception as e:
        print(f"Error during translation: {e}")
        return text 