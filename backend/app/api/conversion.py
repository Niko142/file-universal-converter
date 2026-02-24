from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from io import BytesIO
import os
import uuid
import zipfile

from app.config import ALLOWED_CONVERSIONS
from app.core import get_file, save_file
from app.services import conversion_service
from app.utils.filename import get_media_type, is_valid_filename, transliterate_filename
from app.utils.response import build_file_response, build_zip_response

router = APIRouter()

@router.post("/convert")
async def convert(
    files: list[UploadFile] = File(...),
    conversion_type: str = Form(...),
):
    """
    Конвертация файлов между различными форматами (изображения, документы и шрифты)
    """
    if conversion_type not in ALLOWED_CONVERSIONS:
        raise HTTPException(status_code=400, detail="Ошибка: Недопустимое преобразование форматов")

    expected_input, _ = ALLOWED_CONVERSIONS[conversion_type]
    results: list[tuple[str, bytes]] = []

    for file in files:
        base_name, ext = os.path.splitext(file.filename or "")
        ext = ext.lstrip(".").lower()

        # Валидация имени файла
        if not is_valid_filename(file.filename or ""):
            raise HTTPException(
                status_code=400,
                detail=f"Ошибка: недопустимое имя файла '{file.filename}'"
            )

        # Валидация расширения для каждого файла
        if ext and ext != expected_input:
            raise HTTPException(
                status_code=400,
                detail=f"Ошибка: файл {file.filename} должен быть в формате .{expected_input}, а не .{ext}",
            )

        # Основная логика конвертации 
        try:
            result_bytes, out_ext = conversion_service.convert(file, conversion_type)
        except ValueError as e:
            raise HTTPException(status_code=400, detail=f"{file.filename}: {e}")
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Ошибка при обработке {file.filename}: {e}")

        safe_name = transliterate_filename(base_name)
        final_filename = f"{safe_name}.{out_ext}"

        results.append((final_filename, result_bytes))

    # Если один файл: возвращаем напрямую
    if len(results) == 1:
        final_filename, content = results[0]
        return build_file_response(final_filename, content)

    # Несколько файлов: возвращаем JSON с информацией о файлах
    file_details = []
    for filename, content in results:
        file_id = str(uuid.uuid4())
        save_file(file_id, filename, content)
        
        file_details.append({
            "id": file_id,
            "filename": filename,
            "size": len(content)
        })

    return {
        "files": file_details,
        "total_files": len(file_details)
    }

@router.get("/download-file/{file_id}")
async def download_file(file_id: str):
    """Скачивание конкретного файла отдельно"""
    entry_file = get_file(file_id)
    if not entry_file:
        raise HTTPException(status_code=404, detail="Файл не найден")
    
    filename, content = entry_file
    safe_name = transliterate_filename(filename)    
    return build_file_response(safe_name, content)

@router.post("/download-zip")
async def download_zip(file_ids: list[str] = Form(...)):
    """Создание и скачивание всех файлов в формате ZIP"""
    if not file_ids:
        raise HTTPException(status_code=400, detail="Не указаны файлы для ZIP")
    
    # Проверяем, что все файлы существуют
    files_to_zip = []
    for file_id in file_ids:
        entry_file = get_file(file_id)
        if not entry_file:
            raise HTTPException(status_code=404, detail=f"Ошибка: файл {file_id} не найден")
        files_to_zip.append(entry_file)
    
    # Создаем ZIP
    zip_buffer = BytesIO()
    with zipfile.ZipFile(zip_buffer, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for filename, content in files_to_zip:
            zf.writestr(filename, content)
    zip_buffer.seek(0)

    zip_bytes = zip_buffer.getvalue()

    return build_zip_response(filename="converted_files.zip", content=zip_bytes)