import pytest
from httpx import AsyncClient
from app.models.user import User

@pytest.mark.asyncio
async def test_user_registration_and_login(client: AsyncClient, clear_db):
    # 1. Registro exitoso
    register_data = {
        "username": "newuser",
        "email": "newuser@example.com",
        "password": "strongpassword123"
    }
    
    register_response = await client.post("/users/register", json=register_data)
    assert register_response.status_code == 200
    
    # Verify user exists in DB
    user = await User.find_one(User.email == register_data["email"])
    assert user is not None
    assert user.username == register_data["username"]

    # 2. Login exitoso
    login_data = {
        "email": register_data["email"],
        "password": register_data["password"]
    }
    
    login_response = await client.post("/users/login", json=login_data)
    assert login_response.status_code == 200
    login_json = login_response.json()
    assert "access_token" in login_json
    assert login_json["token_type"] == "bearer"
    # The current UserService.login does not return username in the JSON

@pytest.mark.asyncio
async def test_login_invalid_credentials(client: AsyncClient, clear_db):
    # Try to login with non-existent user
    login_data = {
        "email": "nonexistent@example.com",
        "password": "wrongpassword"
    }
    
    response = await client.post("/users/login", json=login_data)
    # Check if it returns 401 Unauthorized or 400 Bad Request
    assert response.status_code in [400, 401]

@pytest.mark.asyncio
async def test_register_duplicate_email(client: AsyncClient, clear_db):
    # First registration
    user_data = {
        "username": "user1",
        "email": "duplicate@example.com",
        "password": "password123"
    }
    await client.post("/users/register", json=user_data)
    
    # Second registration with same email
    response = await client.post("/users/register", json=user_data)
    assert response.status_code == 400
