FROM python:3.13.7-slim

# Установим зависимости для сборки (компиляция пакетов)
RUN apt-get update && apt-get install -y \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Установка uv
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv

WORKDIR /app

# Копируем файлы проекта и устанавливаем зависимости
COPY pyproject.toml uv.lock ./

RUN uv sync --frozen --no-cache

COPY . .

# Важные переменные окружения
ENV PYTHONUNBUFFERED=1
ENV PYTHONDONTWRITEBYTECODE=1

EXPOSE 8000

# Запуск сервиса
CMD ["uv", "run", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]