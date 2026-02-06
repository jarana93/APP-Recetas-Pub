import sys
import os
import pytest
import pytest_asyncio
import asyncio
from typing import AsyncGenerator, cast, Any

# Ensure the project root is in the Python path for imports
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from httpx import AsyncClient, ASGITransport
from unittest.mock import patch, AsyncMock

from app.main import app
from app.core.config import settings
from beanie import init_beanie
from pymongo.asynchronous.database import AsyncDatabase
from motor.motor_asyncio import AsyncIOMotorClient
from app.models.recipe import Recipe
from app.models.user import User
from app.core.security import create_access_token, hash_password

# Override database name for tests
settings.DB_NAME = "test_recetario_db"



@pytest_asyncio.fixture(scope="function")
async def test_db():
    """Initialize test database and clear it after tests."""
    client = AsyncIOMotorClient(settings.ATLAS_URI)
    db = client[settings.DB_NAME]
    """Problema de tipos porque beanie espera un tipo propio (AsyncDatabase), pero db es AsyncIOMotorDatabase.
    Realemente son compatibles porque AsyncIOMotorDatabase hereda de AsyncDatabase, pero mypy no lo detecta."""
    db_casted = cast( AsyncDatabase, db)
    await init_beanie(database=db_casted, document_models=[Recipe, User])
    yield
    await client.drop_database(settings.DB_NAME)

@pytest_asyncio.fixture(scope="function")
async def client(test_db) -> AsyncGenerator[AsyncClient, None]:
    """Create an async client for testing."""
    # Prevent app from re-initializing Beanie
    with patch("app.main.init_db", new_callable=AsyncMock):
        async with AsyncClient(transport=ASGITransport(app=cast(Any, app)), base_url="http://test") as ac:
            yield ac

@pytest_asyncio.fixture(scope="function")
async def test_user(client, clear_db):
    """Create a test user and return headers with auth token."""
    user_data = {
        "username": "testuser",
        "email": "test@example.com",
        "password": "testpassword",
    }
    # Directly create user in DB
    user = User(
        username=user_data["username"],
        email=user_data["email"],
        password_hash=hash_password(user_data["password"]),
    )
    await user.create()
    token = create_access_token({"sub": str(user.id)})
    return {"user": user, "headers": {"Authorization": f"Bearer {token}"}}

@pytest_asyncio.fixture(scope="function")
async def clear_db(test_db):
    """Clear collections between tests."""
    await Recipe.delete_all()
    await User.delete_all()
