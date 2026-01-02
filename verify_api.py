import asyncio
import httpx
from app.core.database import init_db
from app.models.recipe import Recipe

async def verify():
    # Helper to get a valid ID from the DB
    await init_db()
    recipes = await Recipe.find_all().to_list()
    if not recipes:
        print("No recipes in DB.")
        return
    
    target_id = str(recipes[0].id)
    print(f"Target ID: {target_id}")

    async with httpx.AsyncClient() as client:
        # Test Get by ID (Public)
        url = f"http://127.0.0.1:8000/recipes/{target_id}"
        print(f"GET {url}")
        try:
            resp = await client.get(url)
            print(f"Status: {resp.status_code}")
            if resp.status_code != 200:
                print("Error Body:", resp.text)
            else:
                print("Success Body:", resp.text[:200] + "...")
        except Exception as e:
            print(f"Request failed: {e}")

if __name__ == "__main__":
    asyncio.run(verify())
