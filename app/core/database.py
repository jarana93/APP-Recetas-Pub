from beanie import init_beanie
import motor.motor_asyncio
from app.models.user import User
from app.models.recipe import Recipe
from app.core.config import settings

async def init_db():
    client = motor.motor_asyncio.AsyncIOMotorClient(settings.MONGO_URL)
    db = client[settings.MONGO_DB]
    await init_beanie(database=db, document_models=[User, Recipe])
