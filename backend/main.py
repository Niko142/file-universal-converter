from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.conversion import router

app = FastAPI()

# Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Content-Type", "Content-Disposition"]
)

# Логика API для конвертации
app.include_router(router)

@app.get("/")
def read_root():
    return {"message": "Backend успешно запущен"}

@app.get("/health")
def health_check():
    return {"status": "ok"}
    