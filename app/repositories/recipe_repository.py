from app.models.recipe import Recipe
from typing import List, Optional

class RecipeRepository:
    @staticmethod
    async def create_recipe(data: dict) -> Recipe:
        receta = Recipe(**data)
        return await receta.insert()

    @staticmethod
    async def search_recipes(ingredientes: Optional[List[str]] = None, tipo_cocina: Optional[str] = None):
        query = {}
        if ingredientes:
            query["ingredientes.nombre"] = {"$all": ingredientes}
        if tipo_cocina:
            query["tipo_cocina"] = tipo_cocina
        return await Recipe.find(query).to_list()
