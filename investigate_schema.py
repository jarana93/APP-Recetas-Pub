import asyncio
from app.core.database import init_db
from app.models.recipe import Recipe
from app.schemas.recipe import RecipeResponse
from typing import List

async def main():
    await init_db()
    print("Database initialized.")
    
    recipes = await Recipe.find_all().to_list()
    print(f"Found {len(recipes)} recipes.")
    
    for recipe in recipes:
        try:
            # Validate against schema
            RecipeResponse.model_validate(recipe)
        except Exception as e:
            print(f"Failed to validate recipe {recipe.id} ({recipe.nombre}):")
            print(e)
            print("-" * 20)

if __name__ == "__main__":
    asyncio.run(main())
