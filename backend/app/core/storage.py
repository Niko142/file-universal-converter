from typing import Optional

# Аналог хранилища данных
file_storage: dict[str, tuple[str, bytes]] = {}


def save_file(file_id: str, filename: str, content: bytes) -> None:
    """Сохранение файла в хранилище"""
    file_storage[file_id] = (filename, content)


def get_file(file_id: str) -> Optional[tuple[str, bytes]]:
    """Получение файла из хранилища по ID"""
    return file_storage.get(file_id)
