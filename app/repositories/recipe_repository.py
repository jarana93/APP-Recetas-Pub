from app.models.recipe import Recipe
from typing import List, Optional

class RecipeRepository:
    @staticmethod
    async def create_recipe(data: dict) -> Recipe:
        receta = Recipe(**data)
        return await receta.insert()

    @staticmethod
    async def search_recipes(nombre: Optional[str] = None, ingredientes: Optional[List[str]] = None, tipo_cocina: Optional[str] = None):
        query = {}
        if nombre:
            query["nombre"] = {"$regex": nombre, "$options": "i"}
            # query["nombre"] = nombre
        if ingredientes:
            query["ingredientes.nombre"] = {"$all": ingredientes}
        if tipo_cocina:
            query["tipo_cocina"] = tipo_cocina
        recipes = await Recipe.find(query).to_list()

        return recipes

    @staticmethod
    async def count_recipes():
        count = await Recipe.find().count()
        return count