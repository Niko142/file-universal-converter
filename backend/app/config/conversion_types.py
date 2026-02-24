# Конфигурация поддерживаемых типов конвертации и их MIME-типов
ALLOWED_CONVERSIONS: dict[str, tuple[str, str]] = {
    # Изображения
    "png2jpg": ("png", "jpg"),
    "png2webp": ("png", "webp"),
    "jpg2png": ("jpg", "png"),
    "jpg2webp": ("jpg", "webp"),
    "webp2png": ("webp", "png"),
    "webp2jpg": ("webp", "jpg"),
    # Документы
    "png2pdf": ("png", "pdf"),
    "jpg2pdf": ("jpg", "pdf"),
    "webp2pdf": ("webp", "pdf"),
    # Шрифты
    "ttf2woff": ("ttf", "woff"),
    "ttf2woff2": ("ttf", "woff2"),
}

# MIME-типы для расширений файлов
MEDIA_TYPES: dict[str, str] = {
    "png":   "image/png",
    "jpg":   "image/jpeg",
    "jpeg":  "image/jpeg",
    "webp":  "image/webp",
    "pdf":   "application/pdf",
    "woff":  "font/woff",
    "woff2": "font/woff2",
}