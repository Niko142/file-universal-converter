import io

from fastapi import UploadFile
from PIL import Image


def convert_to_pdf(file: UploadFile) -> tuple[bytes, str]:
    """Конвертация изображения в PDF"""
    input_bytes = file.file.read()
    img = Image.open(io.BytesIO(input_bytes))
    img = img.convert("RGB")

    out = io.BytesIO()
    img.save(out, format="PDF")
    return out.getvalue(), "pdf"
