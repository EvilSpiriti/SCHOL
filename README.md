# Voice Notes -> Lecture (Python + Frontend + Docker)

Проект для:

1. Расшифровки записей с диктофона iPhone (`.m4a`, `.mp3`, `.wav`) в текст.
2. Генерации структурированной лекции на основе расшифровки.

## Технологии

- Backend: Python (FastAPI)
- Frontend: статическая страница (Nginx)
- Инфраструктура: Docker + Docker Compose

## Структура проекта

```text
.
├── backend/
│   ├── app/
│   │   └── main.py
│   └── requirements.txt
├── docker/
│   ├── backend/
│   │   └── Dockerfile
│   ├── frontend/
│   │   └── Dockerfile
│   └── docker-compose.yml
├── frontend/
│   ├── app.js
│   └── index.html
└── prompts/
    ├── lecture_generation_prompt.md
    └── transcription_prompt.md
```

## Быстрый старт

1. Перейти в папку с Docker:

```bash
cd docker
```

2. Запустить проект:

```bash
docker compose up --build
```

3. Приложения будут доступны:

- Frontend: <http://localhost:5173>
- Backend API: <http://localhost:8000>
- Healthcheck: <http://localhost:8000/health>

## Текущий статус

Это стартовый scaffolding:

- Поднят каркас backend на FastAPI.
- Поднят базовый frontend через Nginx (без установки npm-пакетов в Docker).
- Добавлены шаблоны промтов для:
  - расшифровки голосовых;
  - генерации лекции.

## Что дальше

1. Подключить движок транскрибации (например, Whisper / API).
2. Добавить endpoint загрузки аудио и возврата текста.
3. Добавить endpoint генерации лекции на основе текста.
4. Подключить в frontend:
   - загрузку файла;
   - отображение расшифровки;
   - отображение итоговой лекции.
