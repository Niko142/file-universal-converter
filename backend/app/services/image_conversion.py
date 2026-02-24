from fastapi import UploadFile
import io
from PIL import Image

# Конфигурация различных типов конвертации изображений
# Структура: 
# "тип конвертации": (исходный формат, режим конвертации, расширение выходного файла)
CONVERSION_MAP = {
    "png2jpg":  ("JPEG", "RGB", "jpg"),
    "webp2jpg": ("JPEG", "RGB", "jpg"),
    "jpg2png":  ("PNG",  None,  "png"),
    "webp2png": ("PNG",  None,  "png"),
    "png2webp": ("WEBP", None,  "webp"),
    "jpg2webp": ("WEBP", None,  "webp"),
}

def convert_image(file: UploadFile, target_format: str) -> tuple[bytes, str]:
    """Конвертация изображений между форматами PNG, JPG и WEBP"""
    if target_format not in CONVERSION_MAP:
        raise ValueError("Данное преобразование не поддерживается")

    fmt, mode, ext = CONVERSION_MAP[target_format]
    input_bytes = file.file.read()
    img = Image.open(io.BytesIO(input_bytes))

    if mode:
        img = img.convert(mode)

    out = io.BytesIO()
    img.save(out, format=fmt)
    return out.getvalue(), ext