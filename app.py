
import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


# ==================================================
# ENVIRONMENT CONFIGURATION
# ==================================================

load_dotenv()

APP_NAME = os.getenv("APP_NAME", "Tugas14-SaaS")
APP_ENV = os.getenv("APP_ENV", "development")
APP_VERSION = os.getenv("APP_VERSION", "1.0.0")

CORS_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5500,http://127.0.0.1:5500"
    ).split(",")
    if origin.strip()
]


# ==================================================
# APPLICATION INITIALIZATION
# ==================================================

app = FastAPI(
    title=APP_NAME,
    description=(
        "Implementasi Twelve-Factor App dan "
        "AWS EC2 Deployment - Kelompok 7"
    ),
    version=APP_VERSION
)


# ==================================================
# CORS CONFIGURATION
# ==================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"]
)


# ==================================================
# MAIN ENDPOINT
# ==================================================

@app.get("/", tags=["Application"])
def read_root():
    return {
        "app": APP_NAME,
        "environment": APP_ENV,
        "version": APP_VERSION,
        "message": "Twelve-Factor App berjalan dengan baik."
    }


# ==================================================
# HEALTH CHECK ENDPOINT
# ==================================================

@app.get("/health", tags=["Monitoring"])
def health_check():
    return {
        "status": "healthy",
        "service": "backend",
        "environment": APP_ENV
    }
