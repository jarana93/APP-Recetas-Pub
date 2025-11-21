from beanie import init_beanie
import motor.motor_asyncio
from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from pymongo.asynchronous.database import AsyncDatabase

from app.models.user import User
from app.models.recipe import Recipe
from app.core.config import settings 
from typing import Any 

from typing import cast


async def init_db():
    """Inicializa MongoDB con Beanie 2.0"""
    client = AsyncIOMotorClient(settings.ATLAS_URI)
    db: Any = client[settings.DB_NAME]
    
    try:
        await init_beanie(
        database=db,
        document_models=[Recipe, User]
    )
        await test_connection()
    except Exception as e:
        print(f"❌ Error conectando a MongoDB: {e}")
        raise e
    

async def test_connection():
    try:
        # Intentamos contar documentos en la colección de usuarios
        count = await Recipe.count()
        count_user = await User.count()
        print(f"Conexión exitosa. Número de recetas: {count}, Número de usuarios: {count_user}")
    except Exception as e:
        print(f"❌ Error al consultar la BBDD: {e}")