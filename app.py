import os
from dotenv import load_dotenv
from fastapi import FastAPI

load_dotenv()

APP_NAME = os.getenv("APP_NAME", "Tugas13-SaaS")
APP_ENV = os.getenv("APP_ENV", "development")

app = FastAPI(title=APP_NAME)

@app.get("/")
def read_root():
    return {
        "app": APP_NAME,
        "environment": APP_ENV,
        "message": "Twelve-Factor App berjalan dengan baik."
    }