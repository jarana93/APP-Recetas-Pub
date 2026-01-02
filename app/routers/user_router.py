from fastapi import APIRouter
from app.schemas.user import UserCreate, UserLogin
from app.services.user_service import UserService

router = APIRouter(prefix="/users", tags=["Users"])

@router.post("/register")
async def register_user(user: UserCreate):
    return await UserService.register(user.username, user.email, user.password)

@router.post("/login")
async def login_user(user_login: UserLogin):
    return await UserService.login(user_login.email, user_login.password)
