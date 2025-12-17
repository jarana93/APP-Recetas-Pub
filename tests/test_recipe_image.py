import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_create_recipe_with_image(client: AsyncClient, test_user, clear_db):
    headers = test_user["headers"]
    recipe_data = {
        "nombre": "Receta con Foto",
        "ingredientes": {},
        "pasos": {},
        "username": test_user["user"].username,
        "image_url": "/static/images/test.jpg"
    }
    
    response = await client.post("/recipes/", json=recipe_data, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["image_url"] == "/static/images/test.jpg"

@pytest.mark.asyncio
async def test_update_recipe_image(client: AsyncClient, test_user, clear_db):
    headers = test_user["headers"]
    # Create recipe without image
    response = await client.post("/recipes/", json={
        "nombre": "Sin Foto",
        "ingredientes": {},
        "pasos": {},
        "username": test_user["user"].username
    }, headers=headers)
    recipe_id = response.json()["id"]
    
    # Update with image
    update_data = {"image_url": "/static/images/update.jpg"}
    response = await client.patch(f"/recipes/{recipe_id}", json=update_data, headers=headers)
    
    assert response.status_code == 200
    assert response.json()["image_url"] == "/static/images/update.jpg"
