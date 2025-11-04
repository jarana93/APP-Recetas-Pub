from app.models.user import User
from typing import Optional

class UserRepository:
    @staticmethod
    async def create_user(nombre: str, email: str, password_hash: str) -> User:
        user = User(nombre=nombre, email=email, password_hash=password_hash)
        return await user.insert()

    @staticmethod
    async def get_by_email(email: str) -> Optional[User]:
        return await User.find_one(User.email == email)
