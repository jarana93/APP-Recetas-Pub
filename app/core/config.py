from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    MONGO_URL: str = "mongodb://localhost:27017"
    MONGO_DB: str = "recetas_db"
    SECRET_KEY: str = "super_secret_key"  # para JWT
    ALGORITHM: str = "HS256"

settings = Settings()