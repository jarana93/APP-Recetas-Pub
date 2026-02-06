import pytest
from httpx import AsyncClient
from app.models.recipe import Recipe
from bson import ObjectId

@pytest.mark.asyncio
async def test_update_recipe_full_details(client: AsyncClient, test_user, clear_db):
    """
    Test updating all allowed fields in a recipe:
    - Descripcion
    - Ingredientes (updating existing, adding new)
    - Pasos
    - Tipo cocina
    - Tiempo preparacion
    """
    headers = test_user["headers"]
    
    # 1. Create a base recipe
    create_data = {
        "nombre": "Receta Base",
        "descripcion": "Descripcion original",
        "ingredientes": {
            "harina": {"cantidad": 100, "unidad": "gr"},
            "agua": {"cantidad": 200, "unidad": "ml"}
        },
        "pasos": {
            "1": "Mezclar",
            "2": "Hornear"
        },
        "tipo_cocina": ["Original"],
        "tiempo_preparacion": 30,
        "username": test_user["user"].username
    }
    
    create_resp = await client.post("/recipes/", json=create_data, headers=headers)
    assert create_resp.status_code == 200
    recipe_id = create_resp.json()["id"]
    
    # 2. Prepare update data (mimicking what frontend sends)
    update_data = {
        "descripcion": "Descripcion actualizada con más detalles",
        "ingredientes": {
            "harina": {"cantidad": 150, "unidad": "gr"}, # Updated quantity
            "agua": {"cantidad": 200, "unidad": "ml"},   # Unchanged
            "levadura": {"cantidad": 10, "unidad": "gr"} # New ingredient
        },
        "pasos": {
            "1": "Mezclar bien los ingredientes secos", # Updated step
            "2": "Añadir agua",                         # New step sequence
            "3": "Hornear a 200 grados"                 # New step
        },
        "tipo_cocina": ["Original", "Mejorada"],
        "tiempo_preparacion": 45
    }
    
    # 3. Perform PATCH
    response = await client.patch(f"/recipes/{recipe_id}", json=update_data, headers=headers)
    
    # 4. Verify Response
    assert response.status_code == 200
    data = response.json()
    
    assert data["descripcion"] == update_data["descripcion"]
    assert data["tiempo_preparacion"] == 45
    assert len(data["tipo_cocina"]) == 2
    assert "Mejorada" in data["tipo_cocina"]
    
    # Verify Ingredients
    assert data["ingredientes"]["harina"]["cantidad"] == 150
    assert "levadura" in data["ingredientes"]
    
    # Verify Steps
    assert data["pasos"]["1"] == "Mezclar bien los ingredientes secos"
    assert data["pasos"]["3"] == "Hornear a 200 grados"
    
    # 5. Verify Database Persistence
    db_recipe = await Recipe.get(ObjectId(recipe_id))
    assert db_recipe is not None
    assert db_recipe.descripcion == update_data["descripcion"]
    assert db_recipe.ingredientes["harina"].cantidad == 150

@pytest.mark.asyncio
async def test_update_recipe_partial(client: AsyncClient, test_user, clear_db):
    """
    Test that sending only ONE field keeps the others unchanged.
    """
    headers = test_user["headers"]
    
    # Create
    create_data = {
        "nombre": "Solo Update",
        "descripcion": "No cambiar esto",
        "ingredientes": {"a": {"cantidad": 1, "unidad": "u"}},
        "pasos": {"1": "a"},
        "username": test_user["user"].username
    }
    create_resp = await client.post("/recipes/", json=create_data, headers=headers)
    recipe_id = create_resp.json()["id"]
    
    # Update ONLY description
    update_data = {"descripcion": "Solo cambié esto"}
    response = await client.patch(f"/recipes/{recipe_id}", json=update_data, headers=headers)
    
    assert response.status_code == 200
    data = response.json()
    
    # Check updated field
    assert data["descripcion"] == "Solo cambié esto"
    
    # Check unchanged fields preserved
    assert data["nombre"] == "Solo Update"
    assert "a" in data["ingredientes"]
