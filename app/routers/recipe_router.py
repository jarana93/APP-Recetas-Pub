from typing import Optional
from fastapi import APIRouter
from app.schemas.recipe import RecipeCreate
from app.services.recipe_service import RecipeService

router = APIRouter(prefix="/recipes", tags=["Recipes"])

@router.post("/")
async def create_recipe(recipe: RecipeCreate, usuario_id: str):
    data = recipe.dict()
    data["usuario_id"] = usuario_id
    return await RecipeService.create_recipe(data)

@router.get("/search")
async def search_recipes(ingredientes: Optional[list[str]] = None, tipo_cocina: Optional[str] = None):
    return await RecipeService.search(ingredientes, tipo_cocina)
