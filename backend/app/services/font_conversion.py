from fastapi import UploadFile
from fontTools.ttLib import TTFont
import io
from app.config import ALLOWED_CONVERSIONS

def convert_font(file: UploadFile, target_format: str) -> tuple[bytes, str]:
    """Конвертация шрифта TTF в WOFF или WOFF2"""
    
    if target_format not in ALLOWED_CONVERSIONS:
        raise ValueError("Неподдерживаемый тип конвертации")

    _, ext = ALLOWED_CONVERSIONS[target_format]
    input_bytes = file.file.read()
    font = TTFont(io.BytesIO(input_bytes))
    font.flavor = ext

    out_buffer = io.BytesIO()
    font.save(out_buffer)
    
    return out_buffer.getvalue(), ext
