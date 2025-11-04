from beanie import Document
from pydantic import EmailStr
from datetime import datetime

class User(Document):
    nombre: str
    email: EmailStr
    password_hash: str
    fecha_registro: datetime = datetime.utcnow()

    class Settings:
        name = "users"
        indexes = ["email"]
