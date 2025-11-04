from app.repositories.recipe_repository import RecipeRepository

class RecipeService:
    @staticmethod
    async def create_recipe(data: dict):
        return await RecipeRepository.create_recipe(data)

    @staticmethod
    async def search(ingredientes=None, tipo_cocina=None):
        return await RecipeRepository.search_recipes(ingredientes, tipo_cocina)
