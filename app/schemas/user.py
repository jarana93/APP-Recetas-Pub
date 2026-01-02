from pydantic import BaseModel, EmailStr

class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str

class UserRead(BaseModel):
    _id: str
    username: str
    email: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str
