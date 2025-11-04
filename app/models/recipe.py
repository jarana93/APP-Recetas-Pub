from beanie import Document, Indexed
from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional
from bson import ObjectId

class Ingredient(BaseModel):
    nombre: str
    cantidad: float
    unidad: str

class Recipe(Document):
    titulo: str
    descripcion: Optional[str]
    tipo_cocina: List[str]  # tags
    ingredientes: List[Ingredient]
    pasos: List[str]
    usuario_id: ObjectId
    fecha_creacion: datetime = datetime.utcnow()

    class Settings:
        name = "recipes"
        indexes = ["tipo_cocina", "ingredientes.nombre", "usuario_id"]
