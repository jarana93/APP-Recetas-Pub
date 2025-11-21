from beanie import Document, Indexed
from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional, Dict
from bson import ObjectId
from app.models.user import User

class IngredientInfo(BaseModel):
    cantidad: Optional[float] = None
    unidad: Optional[str] = None

class Recipe(Document):
    _id : Optional [ObjectId] = None
    nombre: str
    tipo_cocina: Optional[List[str]] = None # tags
    ingredientes:  Dict[str, IngredientInfo] 
    pasos: Dict[str, str]
    username: str

    class Settings:
        name = "Recetas"
        indexes = ["tipo_cocina", "usuario_id"]
        
    model_config = {
        "arbitrary_types_allowed": True
    }


