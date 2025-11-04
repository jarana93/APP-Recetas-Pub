from fastapi import FastAPI
from app.core.database import init_db
from app.routers import user_router, recipe_router

app = FastAPI(title="Recetario MongoDB API")

@app.on_event("startup")
async def startup():
    await init_db()

app.include_router(user_router.router)
app.include_router(recipe_router.router)
