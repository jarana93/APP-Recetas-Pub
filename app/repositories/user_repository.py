from app.models.user import User
from typing import Optional
from pydantic import EmailStr

class UserRepository:
    @staticmethod
    async def create_user(username: str, email: EmailStr, password_hash: str) -> User:
        user = User(username=username, email=email, password_hash=password_hash)
        return await user.insert()

    @staticmethod

    async def get_by_email(email: EmailStr) -> Optional[User]:
        # user = await User.find_one(User.email == email)
        user = await User.find_one({"email": email})
        return user
