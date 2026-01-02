from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.core.database import init_db, test_connection
from app.routers import user_router, recipe_router, upload_router
from fastapi.staticfiles import StaticFiles
import os

app = FastAPI(title="Recetario MongoDB API")

# @app.on_event("startup")
# async def startup():
#     await init_db()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Evento de startup
    await init_db()

    # Ceder el control a la aplicación
    yield

    # Evento de shutdown (opcional)

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Recetario MongoDB API", lifespan=lifespan)

# Configuración de CORS
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Asegurar que existe el directorio de estáticos
os.makedirs("static/images", exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")

app.include_router(user_router.router)
app.include_router(recipe_router.router)
app.include_router(upload_router.router)