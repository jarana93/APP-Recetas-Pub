import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_create_recipe_with_time(client: AsyncClient, test_user, clear_db):
    headers = test_user["headers"]
    recipe_data = {
        "nombre": "Receta Rápida",
        "ingredientes": {},
        "pasos": {},
        "username": test_user["user"].username,
        "tiempo_preparacion": 15
    }
    
    response = await client.post("/recipes/", json=recipe_data, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["tiempo_preparacion"] == 15

@pytest.mark.asyncio
async def test_filter_by_time(client: AsyncClient, test_user, clear_db):
    headers = test_user["headers"]
    
    # Receta A: 10 mins
    await client.post("/recipes/", json={
        "nombre": "Rápida", "ingredientes": {}, "pasos": {}, "username": test_user["user"].username, "tiempo_preparacion": 10
    }, headers=headers)
    
    # Receta B: 30 mins
    await client.post("/recipes/", json={
        "nombre": "Lenta", "ingredientes": {}, "pasos": {}, "username": test_user["user"].username, "tiempo_preparacion": 30
    }, headers=headers)
    
    # Filtrar <= 15 mins (Debería encontrar 'Rápida')
    response = await client.get("/recipes/search?max_tiempo_preparacion=15")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["nombre"] == "Rápida"
    
    # Filtrar <= 5 mins (No debería encontrar nada)
    response = await client.get("/recipes/search?max_tiempo_preparacion=5")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 0
    
    # Filtrar <= 40 mins (Debería encontrar ambas)
    response = await client.get("/recipes/search?max_tiempo_preparacion=40")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 2
