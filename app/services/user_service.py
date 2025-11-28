from app.repositories.user_repository import UserRepository
from app.core.security import hash_password, verify_password, create_access_token
from fastapi import HTTPException, status

class UserService:
    @staticmethod
    async def register(nombre: str, email: str, password: str):
        existing = await UserRepository.get_by_email(email)
        if existing:
            raise HTTPException(status_code=400, detail="Email ya registrado")
        password_hash = hash_password(password)
        return await UserRepository.create_user(nombre, email, password_hash)

    @staticmethod
    async def login(email: str, password: str):
        user = await UserRepository.get_by_email(email)
        if not user or not verify_password(password, user.password_hash):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Credenciales inválidas")
        token = create_access_token({"sub": str(user.id)})
        return {"access_token": token, "token_type": "bearer"}
