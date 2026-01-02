import pytest
from httpx import AsyncClient
from bson import ObjectId

@pytest.mark.asyncio
async def test_create_and_get_recipe_by_id(client: AsyncClient, test_user, clear_db):
    headers = test_user["headers"]
    
    # Payload full con nuevas funcionalidades
    recipe_data = {
        "nombre": "Receta de Prueba",
        "descripcion": "Probando todas las funcionalidades nuevas",
        "ingredientes": {
            "ingrediente1": {"cantidad": 100, "unidad": "gr"},
            "ingrediente2": {"cantidad": 2, "unidad": "piezas"}
        },
        "pasos": {
            "1": "Paso uno",
            "2": "Paso dos"
        },
        "tipo_cocina": ["Test", "Fusión"],
        "tiempo_preparacion": 45,
        "image_url": "http://ejemplo.com/img.jpg",
        "username": test_user["user"].username
    }
    
    # 1. Crear Receta
    print("Creating recipe...")
    create_response = await client.post("/recipes/", json=recipe_data, headers=headers)
    assert create_response.status_code == 200, f"Create failed: {create_response.text}"
    create_data = create_response.json()
    
    recipe_id = create_data["id"]
    assert recipe_id is not None
    assert create_data["tiempo_preparacion"] == 45
    
    # 2. Recuperar por ID
    print(f"Fetching recipe {recipe_id}...")
    get_response = await client.get(f"/recipes/{recipe_id}")
    assert get_response.status_code == 200, f"Get failed: {get_response.text}"
    
    get_data = get_response.json()
    
    # Validaciones
    assert get_data["id"] == recipe_id
    assert get_data["nombre"] == "Receta de Prueba"
    assert get_data["tiempo_preparacion"] == 45
    assert get_data["ingredientes"]["ingrediente1"]["cantidad"] == 100
    assert get_data["pasos"]["1"] == "Paso uno"
    assert get_data["username"] == test_user["user"].username

    print("Test passed successfully!")
