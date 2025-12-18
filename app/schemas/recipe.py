from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict
from bson import ObjectId

class IngredientCreate(BaseModel):
    cantidad: float
    unidad: str

class RecipeCreate(BaseModel):
    nombre: str
    descripcion: Optional[str] = None
    tipo_cocina: Optional[List[str]] = None
    ingredientes: Dict[str, IngredientCreate]
    pasos: Dict[str, str]
    image_url: Optional[str] = None
    tiempo_preparacion: Optional[int] = None
    username: str

class RecipeResponse(BaseModel):
    model_config = ConfigDict(populate_by_name=True, from_attributes=True)
    
    id: str
    nombre: str
    descripcion: Optional[str] = None
    tipo_cocina: Optional[List[str]] = None
    ingredientes: Dict[str, IngredientCreate]
    pasos: Dict[str, str]
    image_url: Optional[str] = None
    tiempo_preparacion: Optional[int] = None
    username: str
    usuario_id: Optional[str] = None

class RecipeRead(BaseModel):
    id: str
    nombre: str
    tipo_cocina: Optional[List[str]]
    ingredientes: Dict[str, IngredientCreate]
    tiempo_preparacion: Optional[int] = None

class RecipeUpdate(BaseModel):
    nombre: Optional[str] = None
    descripcion: Optional[str] = None
    tipo_cocina: Optional[List[str]] = None
    ingredientes: Optional[Dict[str, IngredientCreate]] = None
    pasos: Optional[Dict[str, str]] = None
    image_url: Optional[str] = None
    tiempo_preparacion: Optional[int] = None