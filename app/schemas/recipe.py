from pydantic import BaseModel, Field, ConfigDict, field_validator
from typing import List, Optional, Dict, Any
from bson import ObjectId

class IngredientCreate(BaseModel):
    cantidad: float
    unidad: str

class IngredientRead(BaseModel):
    cantidad: Optional[float] = 0.0
    unidad: Optional[str] = ""

class RecipeCreate(BaseModel):
    nombre: str
    descripcion: Optional[str] = None
    tipo_cocina: Optional[List[str]] = None
    ingredientes: Dict[str, IngredientCreate]
    pasos: Dict[str, str]
    image_url: Optional[str] = None
    tiempo_preparacion: Optional[int] = None

class RecipeResponse(BaseModel):
    model_config = ConfigDict(populate_by_name=True, from_attributes=True)
    
    id: str
    nombre: str
    descripcion: Optional[str] = None
    tipo_cocina: Optional[List[str]] = None
    ingredientes: Dict[str, Optional[IngredientRead]]
    pasos: Dict[str, str]
    image_url: Optional[str] = None
    tiempo_preparacion: Optional[int] = None
    username: str
    usuario_id: Optional[str] = None

    @field_validator('id', 'usuario_id', mode='before')
    @classmethod
    def convert_objectid_to_str(cls, v):
        if v is None:
            return None
        return str(v)

    @field_validator('ingredientes', mode='before')
    @classmethod
    def convert_ingredients(cls, v):
        # Si v es un dict de objetos (IngredientInfo), lo convertimos a dict de dicts
        new_ingredientes = {}
        for key, value in v.items():
            if hasattr(value, 'model_dump'):
                new_ingredientes[key] = value.model_dump()
            elif isinstance(value, dict):
                 new_ingredientes[key] = value
            else:
                # Fallback, aunque no debería pasar si la DB está bien
                 new_ingredientes[key] = value
        return new_ingredientes

class RecipeRead(BaseModel):
    id: str
    nombre: str
    tipo_cocina: Optional[List[str]]
    ingredientes: Dict[str, Optional[IngredientRead]]
    tiempo_preparacion: Optional[int] = None

class RecipeUpdate(BaseModel):
    nombre: Optional[str] = None
    descripcion: Optional[str] = None
    tipo_cocina: Optional[List[str]] = None
    ingredientes: Optional[Dict[str, IngredientCreate]] = None
    pasos: Optional[Dict[str, str]] = None
    image_url: Optional[str] = None
    tiempo_preparacion: Optional[int] = None