from pydantic import BaseModel
from typing import List, Optional

class IngredientCreate(BaseModel):
    nombre: str
    cantidad: float
    unidad: str

class RecipeCreate(BaseModel):
    titulo: str
    descripcion: Optional[str]
    tipo_cocina: List[str]
    ingredientes: List[IngredientCreate]
    pasos: List[str]

class RecipeRead(BaseModel):
    id: str
    titulo: str
    tipo_cocina: List[str]
    ingredientes: List[IngredientCreate]
