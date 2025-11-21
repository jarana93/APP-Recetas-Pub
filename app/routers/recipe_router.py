from typing import List, Optional, Dict
from fastapi import APIRouter
from app.schemas.recipe import RecipeCreate
from app.services.recipe_service import RecipeService
from app.models.recipe import IngredientInfo

router = APIRouter(prefix="/recipes", tags=["Recipes"])

@router.post("/")
async def create_recipe(recipe: RecipeCreate, usuario_id: str):
    data = recipe.model_dump()
    data["usuario_id"] = usuario_id
    return await RecipeService.create_recipe(data)
 
@router.get("/search")
async def search_recipes(nombre: Optional[str] = None, ingredientes: Optional[Dict[str, IngredientInfo]] = None, tipo_cocina: Optional[List[str]] = None):
    return await RecipeService.search(nombre, ingredientes, tipo_cocina)

@router.get("/num_recetas")
async def num_recetas():
    return await RecipeService.count()