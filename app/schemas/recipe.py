from pydantic import BaseModel
from typing import List, Optional, Dict

class IngredientCreate(BaseModel):
    cantidad: float
    unidad: str

class RecipeCreate(BaseModel):
    nombre: str
    descripcion: Optional[str] = None
    tipo_cocina: Optional[List[str]] = None
    ingredientes: Dict[str, IngredientCreate]
    pasos: Dict[str, str]
    username: str

class RecipeRead(BaseModel):
    id: str
    nombre: str
    tipo_cocina: Optional[List[str]]
    ingredientes: Dict[str, IngredientCreate]

class RecipeUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    ingredients: Optional[List[str]] = None
    tags: Optional[List[str]] = None

# class RecipeDelete(BaseModel):
#     title: Optional[str] = None
#     description: Optional[str] = None
#     ingredients: Optional[List[str]] = None
#     tags: Optional[List[str]] = None