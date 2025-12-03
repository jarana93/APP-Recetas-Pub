import pytest
from httpx import AsyncClient
from app.models.recipe import Recipe
from app.models.user import User
from app.core.security import create_access_token, hash_password
from bson import ObjectId

@pytest.mark.asyncio
async def test_create_recipe(client: AsyncClient, test_user, clear_db):
    headers = test_user["headers"]
    recipe_data = {
        "nombre": "Paella Valenciana",
        "descripcion": "Paella tradicional de Valencia",
        "ingredientes": {
            "arroz": {"cantidad": 500, "unidad": "gramos"},
            "pollo": {"cantidad": 500, "unidad": "gramos"}
        },
        "pasos": {"paso1": "Freír pollo", "paso2": "Añadir arroz", "paso3": "Cocer"},
        "tipo_cocina": ["Española"],
        "username": test_user["user"].username
    }
    
    response = await client.post("/recipes/", json=recipe_data, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["nombre"] == recipe_data["nombre"]
    assert data["usuario_id"] == str(test_user["user"].id)
    
    # Verify in DB - convertir string a ObjectId
    recipe_db = await Recipe.find_one({"_id": ObjectId(data["id"])})
    assert recipe_db is not None
    assert recipe_db.nombre == recipe_data["nombre"]

@pytest.mark.asyncio
async def test_search_recipes(client: AsyncClient, test_user, clear_db):
    headers = test_user["headers"]
    # Create a recipe first
    recipe_data = {
        "nombre": "Gazpacho",
        "ingredientes": {"tomate": {"cantidad": 1, "unidad": "kg"}},
        "pasos": {"paso1": "Batir todo"},
        "tipo_cocina": ["Española", "Verano"],
        "username": test_user["user"].username
    }
    await client.post("/recipes/", json=recipe_data, headers=headers)
    
    # Search by name
    response = await client.get("/recipes/search?nombre=Gazpacho")
    assert response.status_code == 200
    data = response.json()
    assert len(data) >= 1
    assert data[0]["nombre"] == "Gazpacho"
    
    # Search by non-existent name
    response = await client.get("/recipes/search?nombre=Pizza")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 0

@pytest.mark.asyncio
async def test_count_recipes(client: AsyncClient, test_user, clear_db):
    headers = test_user["headers"]
    await client.post("/recipes/", json={"nombre": "R1", "ingredientes": {}, "pasos": {}, "username": test_user["user"].username}, headers=headers)
    await client.post("/recipes/", json={"nombre": "R2", "ingredientes": {}, "pasos": {}, "username": test_user["user"].username}, headers=headers)
    
    response = await client.get("/recipes/num_recetas")
    assert response.status_code == 200
    assert response.json() == 2

@pytest.mark.asyncio
async def test_update_recipe(client: AsyncClient, test_user, clear_db):
    headers = test_user["headers"]
    # Create recipe
    create_resp = await client.post("/recipes/", json={
        "nombre": "Tortilla", 
        "ingredientes": {}, 
        "pasos": {}, 
        "username": test_user["user"].username
    }, headers=headers)
    recipe_id = create_resp.json()["id"]
    
    # Update recipe
    update_data = {"nombre": "Tortilla de Patatas"}
    response = await client.patch(f"/recipes/recipes/{recipe_id}", json=update_data, headers=headers)
    
    assert response.status_code == 200
    assert response.json()["nombre"] == "Tortilla de Patatas"
    
    # Verify DB
    recipe = await Recipe.find_one({"_id": ObjectId(recipe_id)})
    if recipe is not None:
        assert recipe.nombre == "Tortilla de Patatas"

@pytest.mark.asyncio
async def test_update_recipe_unauthorized(client: AsyncClient, test_user, clear_db):
    # Create another user
    other_user = User(username="other", email="other@example.com", password_hash=hash_password("pwd"))
    await other_user.create()
    other_token = create_access_token({"sub": str(other_user.id)})
    other_headers = {"Authorization": f"Bearer {other_token}"}
    
    # User 1 creates recipe
    create_resp = await client.post("/recipes/", json={
        "nombre": "Original", 
        "ingredientes": {}, 
        "pasos": {}, 
        "username": test_user["user"].username
    }, headers=test_user["headers"])
    recipe_id = create_resp.json()["id"]
    
    # User 2 tries to update
    response = await client.patch(f"/recipes/recipes/{recipe_id}", json={"nombre": "Hacked"}, headers=other_headers)
    
    assert response.status_code == 403

@pytest.mark.asyncio
async def test_delete_recipe(client: AsyncClient, test_user, clear_db):
    headers = test_user["headers"]
    # Create recipe
    create_resp = await client.post("/recipes/", json={
        "nombre": "To Delete", 
        "ingredientes": {}, 
        "pasos": {}, 
        "username": test_user["user"].username
    }, headers=headers)
    recipe_id = create_resp.json()["id"]
    
    # Delete recipe
    response = await client.delete(f"/recipes/recipes/{recipe_id}", headers=headers)
    assert response.status_code == 204
    
    # Verify DB
    recipe = await Recipe.find_one({"_id": ObjectId(recipe_id)})
    assert recipe is None

@pytest.mark.asyncio
async def test_delete_recipe_unauthorized(client: AsyncClient, test_user, clear_db):
    # Create another user
    other_user = User(username="other2", email="other2@example.com", password_hash=hash_password("pwd"))
    await other_user.create()
    other_token = create_access_token({"sub": str(other_user.id)})
    other_headers = {"Authorization": f"Bearer {other_token}"}
    
    # User 1 creates recipe
    create_resp = await client.post("/recipes/", json={
        "nombre": "Safe", 
        "ingredientes": {}, 
        "pasos": {}, 
        "username": test_user["user"].username
    }, headers=test_user["headers"])
    recipe_id = create_resp.json()["id"]
    
    # User 2 tries to delete
    response = await client.delete(f"/recipes/recipes/{recipe_id}", headers=other_headers)
    
    assert response.status_code == 403
    
    # Verify still exists
    recipe = await Recipe.find_one({"_id": ObjectId(recipe_id)})
    assert recipe is not None
