from app.repositories.recipe_repository import RecipeRepository

class RecipeService:
    @staticmethod
    async def create_recipe(data: dict):
        return await RecipeRepository.create_recipe(data)

    @staticmethod
    async def search(nombre = None, ingredientes=None, tipo_cocina=None, max_tiempo_preparacion: int = None, username: str = None):
        return await RecipeRepository.search_recipes(nombre, ingredientes, tipo_cocina, max_tiempo_preparacion, username)
    
    @staticmethod
    async def count( ):
        return await RecipeRepository.count_recipes()