from pydantic_settings import BaseSettings
from dotenv import dotenv_values

config = dotenv_values(".env")

class Settings(BaseSettings):
    ATLAS_URI: str 
    DB_NAME: str 
    # Colecciones
    COLLECTION_USERS: str = "Users"
    COLLECTION_RECETAS: str = "Recetas"
    
    SECRET_KEY: str = "super_secret_key"  # para JWT
    ALGORITHM: str = "HS256"

    class Config:
        env_file = ".env"

settings = Settings( ATLAS_URI= str(config["ATLAS_URI"]), 
                     DB_NAME= str(config["DB_NAME"]) )
