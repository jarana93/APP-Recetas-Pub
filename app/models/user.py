from beanie import Document
from pydantic import EmailStr
from datetime import datetime, timezone
from bson import ObjectId
from typing import Optional, List

class User(Document):
    _id : Optional [ObjectId] = None
    username: str
    password_hash: str
    # email: EmailStr
    email: str
    fecha_registro: datetime = datetime.now(timezone.utc)
 
    class Settings:
        name = "Users"
        indexes = ["email"]
