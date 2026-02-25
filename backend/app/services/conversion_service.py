from typing import Callable

from fastapi import UploadFile

from app.services.docs_conversion import convert_to_pdf
from app.services.font_conversion import convert_font
from app.services.image_conversion import convert_image

ConversionHandler = Callable[[UploadFile, str], tuple[bytes, str]]


class ConversionService:
    """
    Централизованный сервис для обработки конвертации файлов
    """

    def __init__(self):
        self._handlers: dict[str, ConversionHandler] = {}

    def register(self, conversion_type: str, handler: ConversionHandler) -> None:
        """Регистрация обработчика конвертации для определенного типа"""
        self._handlers[conversion_type] = handler

    def convert(self, file: UploadFile, conversion_type: str) -> tuple[bytes, str]:
        """Запуск конвертации файла"""
        if conversion_type not in self._handlers:
            raise ValueError(
                f"Ошибка: неподдерживаемый тип конвертации: {conversion_type}"
            )
        return self._handlers[conversion_type](file, conversion_type)

    @property
    def supported_types(self) -> set[str]:
        return set(self._handlers.keys())


def _pdf_handler(file: UploadFile, _: str) -> tuple[bytes, str]:
    """Обертка для единообразия сигнатуры"""
    return convert_to_pdf(file)


# Инициализация сервиса для конвертации
conversion_service = ConversionService()

# Регистрация всех поддерживаемых вариантов конвертаций
conversion_service.register("png2jpg", convert_image)
conversion_service.register("jpg2png", convert_image)
conversion_service.register("png2webp", convert_image)
conversion_service.register("jpg2webp", convert_image)
conversion_service.register("webp2png", convert_image)
conversion_service.register("webp2jpg", convert_image)
conversion_service.register("png2pdf", _pdf_handler)
conversion_service.register("jpg2pdf", _pdf_handler)
conversion_service.register("webp2pdf", _pdf_handler)
conversion_service.register("ttf2woff", convert_font)
conversion_service.register("ttf2woff2", convert_font)
