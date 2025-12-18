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
    descripcion: Optional[str] = None
    tipo_cocina: Optional[List[str]] = None # tags
    ingredientes:  Dict[str, IngredientInfo] 
    pasos: Dict[str, str]
    image_url: Optional[str] = None
    tiempo_preparacion: Optional[int] = None # minutos
    username: str
    usuario_id: Optional[PydanticObjectId] = None

    class Settings:
        name = "Recetas"
        indexes = ["tipo_cocina", "username"]
        
    model_config = {
        "arbitrary_types_allowed": True
    }


