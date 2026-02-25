# File-Universal-Converter

## Описание

Проект представляет собой `MVP` универсального веб-конвертера для работы с шрифтами (ttf, woff, woff2), документами (pdf) и изображениями (png, jpg, webp). Создан для решения личных задач по конвертации файлов различных форматов.

![Скриншот программы](/frontend/public/image.png)

## Мотивация создания

Этот проект был разработан исходя из личных потребностей:

- **Личная потребность**: необходимость в удобном инструменте для повседневных задач конвертации файлов
- **Частая работа с дизайном**: необходимость быстро конвертировать шрифты для веб-проектов
- **Оптимизация изображений**: потребность в быстром изменении форматов
- **Скорость и удобство**: желание иметь единый инструмент вместо множества онлайн-сервисов, а также без каких-либо ограничений
- **Знакомство с vibe-coding:** начальная структура, идея и функциональная логика были реализованы с использованием Cursor для исследования этого подхода к разработке

На основе этого опыта были сформированы выводы относительно направления vibe-coding, текущие проблемы и перспективы в дальнейшем.

## Ссылки

[Демоверсия программы](https://file-universal-converter.onrender.com)

## Запуск и установка

### Docker (рекомендуется)

1. Клонируем репозиторий:

   ```bash
   git clone https://github.com/Niko142/file-universal-converter.git
   cd file-universal-converter
   ```

2. Запускаем через Docker-Compose:

   ```bash
   docker-compose up --build
   ```

3. Открываем интерфейс в браузере:

- **Frontend:** `http://localhost:5173`
- **Backend API:** `http://localhost:8000`

### Ручная установка

#### Backend

1. Переходим в папку backend после того, как клонировали репозиторий:

   ```bash
   cd backend
   ```

2. Устанавливаем зависимости через `uv`:

   ```bash
   uv sync
   ```

   Если `uv` не установлен:

   ```bash
   # для Windows
   powershell -c "irm https://astral.sh/uv/install.ps1 | iex"
   # macOS / Linux
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```

3. Запускаем сервер:

   ```bash
   uv run uvicorn main:app --reload
   ```

#### Frontend

1. Переходим в папку frontend:

   ```bash
   cd frontend
   ```

2. Устанавливаем зависимости:

   ```bash
   npm install
   ```

3. Запускаем dev-сборку:

   ```bash
   npm run dev
   ```

4. При необходимости формируем production-сборку:

   ```bash
   npm run build
   npm run preview
   ```

## Основные возможности

- **Конвертация шрифтов:**
  - TTF → WOFF
  - TTF → WOFF2

- **Конвертация документов:**
  - PNG → PDF
  - JPG → PDF
  - WEBP → PDF
- **Конвертация изображений:**
  - PNG → JPG
  - JPG → PNG
  - PNG → WEBP
  - JPG → WEBP
  - WEBP → PNG
  - WEBP → JPG

## Стек технологий

**Backend**:

- Python
- FastAPI
- uv - пакетный менеджер и средство запуска проекта
- Ruff - форматирование, поиск ошибок
- Fonttools - для конвертации шрифтов
- Pillow - обработка изображений

**Frontend**:

- HTML
- CSS
- JavaScript
- Vite (Сборщик)
- Vitest (тестирование)

## Структура проекта

```text
FontImageConverter
├── README.md
├── backend
│   ├── Dockerfile
│   ├── app
│   │   ├── api
│   │   ├── config
│   │   ├── core
│   │   ├── services
│   │   └── utils
│   ├── main.py
│   ├── pyproject.toml
│   └── uv.lock
├── docker-compose.yml
└── frontend
    ├── Dockerfile
    ├── eslint.config.js
    ├── index.html
    ├── jsconfig.json
    ├── nginx.conf
    ├── package-lock.json
    ├── package.json
    ├── public
    │   ├── favicon.ico
    │   └── image.png
    ├── src
    │   ├── config
    │   ├── constants
    │   ├── features
    │   ├── main.js
    │   ├── services
    │   ├── style.css
    │   └── utils
    └── vite.config.js
```

## Планы на развитие проекта

- Добавление новых форматов и методов конвертации
- Рефакторинг на TypeScript
- Улучшение алгоритмов конвертации
- Применение алгоритмов для большего сжатия размера файлов
