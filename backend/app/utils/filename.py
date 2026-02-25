import os
import re

from transliterate import translit

from app.config import MEDIA_TYPES

INVALID_CHARS_REGEX = r"[^A-Za-z0-9_\-\.]+"
VALID_FILENAME_REGEX = r"^[A-Za-z\u0400-\u04FF0-9_\-\.\s]+$"


def transliterate_filename(filename: str) -> str:
    """Транслитерация и очистка имени файла для использования в заголовках"""
    name, ext = os.path.splitext(filename)
    try:
        name = translit(name, "ru", reversed=True)
    except Exception:
        name = filename
    # Убираем лишние символы, заменяя их на "_"
    name = re.sub(INVALID_CHARS_REGEX, "_", name)
    return f"{name}{ext}"


def is_valid_filename(filename: str) -> bool:
    """Проверка валидности имени файла"""
    return re.match(VALID_FILENAME_REGEX, filename) is not None


def get_media_type(ext: str) -> str:
    """Получение MIME-типа по расширению файла"""
    return MEDIA_TYPES.get(ext.lower(), "application/octet-stream")
