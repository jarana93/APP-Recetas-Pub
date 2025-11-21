from fastapi import APIRouter
from app.schemas.user import UserCreate
from app.services.user_service import UserService

router = APIRouter(prefix="/users", tags=["Users"])

@router.post("/register")
async def register_user(user: UserCreate):
    return await UserService.register(user.username, user.email, user.password)

@router.post("/login")
async def login_user(email: str, password: str):
    return await UserService.login(email, password)
