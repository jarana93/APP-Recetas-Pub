from beanie import Document, Indexed, PydanticObjectId
from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional, Dict
from app.models.user import User

class IngredientInfo(BaseModel):
    cantidad: Optional[float] = None
    unidad: Optional[str] = None

class Recipe(Document):
    _id : Optional [PydanticObjectId] = None
    nombre: str
    tipo_cocina: Optional[List[str]] = None # tags
    ingredientes:  Dict[str, IngredientInfo] 
    pasos: Dict[str, str]
    username: str
    # username_id: PydanticObjectId

    class Settings:
        name = "Recetas"
        indexes = ["tipo_cocina", "username"]
        
    model_config = {
        "arbitrary_types_allowed": True
    }


