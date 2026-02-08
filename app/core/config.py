from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding='utf-8', extra='ignore')
    
    ATLAS_URI: str 
    DB_NAME: str = "recetas_db"
    # Colecciones
    COLLECTION_USERS: str = "Users"
    COLLECTION_RECETAS: str = "Recetas"
    
    SECRET_KEY: str  # para JWT
    ALGORITHM: str = "HS256"

settings = Settings()
