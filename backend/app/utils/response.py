import urllib.parse

from fastapi import Response

from app.utils.filename import get_media_type


def build_file_response(filename: str, content: bytes) -> Response:
    """Формирование HTTP-ответа для скачивания одного файла"""
    quoted_filename = urllib.parse.quote(filename, safe="")
    ext = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""

    return Response(
        content=content,
        media_type=get_media_type(ext),
        headers={
            "Content-Disposition": f"attachment; filename=\"{filename}\"; filename*=UTF-8''{quoted_filename}",
            "Content-Length": str(len(content)),
        },
    )


def build_zip_response(
    filename: str = "converted_files.zip", content: bytes = b""
) -> Response:
    """Формирование HTTP-ответа для скачивания ZIP-архива"""
    return Response(
        content=content,
        media_type="application/zip",
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "Content-Length": str(len(content)),
        },
    )
