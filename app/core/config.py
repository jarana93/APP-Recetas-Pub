from pydantic_settings import BaseSettings
from pydantic import ConfigDict
from dotenv import dotenv_values

config = dotenv_values(".env")

class Settings(BaseSettings):
    model_config = ConfigDict(env_file=".env")
    
    ATLAS_URI: str 
    DB_NAME: str 
    # Colecciones
    COLLECTION_USERS: str = "Users"
    COLLECTION_RECETAS: str = "Recetas"
    
    SECRET_KEY: str  # para JWT
    ALGORITHM: str = "HS256"

settings = Settings( ATLAS_URI= str(config["ATLAS_URI"]), 
                     DB_NAME= str(config["DB_NAME"]),
                     SECRET_KEY=str(config["SECRET_KEY"]),
                     ALGORITHM= str(config["ALGORITHM"])  
                       )
