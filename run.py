
import os

import uvicorn
from dotenv import load_dotenv


load_dotenv()


if __name__ == "__main__":

    app_env = os.getenv("APP_ENV", "development")
    host = os.getenv("HOST", "127.0.0.1")
    port = int(os.getenv("PORT", "8000"))

    uvicorn.run(
        "app:app",
        host=host,
        port=port,
        reload=(app_env.lower() == "development")
    )
