import io
from pypdf import PdfReader

def extract_text_from_pdf(file_content: bytes) -> str:
    """Extracts text from the bytes of a PDF file."""
    try:
        pdf_file = io.BytesIO(file_content)
        reader = PdfReader(pdf_file)
        text = ""
        for page in reader.pages:
            text += page.extract_text() or ""
        return text
    except Exception as e:
        print(f"Error parsing PDF: {e}")
        return ""