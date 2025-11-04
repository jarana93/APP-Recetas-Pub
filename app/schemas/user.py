from pydantic import BaseModel, EmailStr

class UserCreate(BaseModel):
    nombre: str
    email: EmailStr
    password: str

class UserRead(BaseModel):
    id: str
    nombre: str
    email: EmailStr
