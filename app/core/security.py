from passlib.context import CryptContext
from jose import jwt, JWTError
from datetime import datetime, timedelta, timezone
from app.core.config import settings
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.models.user import User
from bson import ObjectId
import bcrypt

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# def hash_password(password: str):
#     # Truncar a 72 bytes (límite de bcrypt)
#     password_truncated = password.encode("utf-8")[:72].decode("utf-8", errors="ignore")
#     return pwd_context.hash(password_truncated)

# def verify_password(password: str, hashed: str):
#     # Truncar a 72 bytes (igual que en hash_password)
#     password_truncated = password.encode("utf-8")[:72].decode("utf-8", errors="ignore")
#     return pwd_context.verify(password_truncated, hashed)

def hash_password(password: str) -> str:
    """Hash a password using bcrypt"""
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, hashed: str) -> bool:
    """Verify a password against its hash"""
    return bcrypt.checkpw(
        plain_password.encode("utf-8"),
        hashed.encode("utf-8"),
    )

def create_access_token(data: dict, expires_delta: timedelta = timedelta(hours=1)):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + expires_delta
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
) -> User:
    """
    Decodifica el JWT del header Authorization y retorna el usuario actual.
    
    Raises:
        HTTPException: Si el token es inválido o el usuario no existe
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="No se pudo validar las credenciales",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    try:
        # Obtener el token del header
        token = credentials.credentials
        
        # Decodificar el JWT
        payload = jwt.decode(
            token, 
            settings.SECRET_KEY, 
            algorithms=[settings.ALGORITHM]
        )
        
        # Extraer el identificador del usuario (puede ser email, username, o user_id)
        user_id = payload.get("sub")
        if user_id is None:
            raise credentials_exception
            
    except JWTError:
        raise credentials_exception
    
    # Buscar el usuario en la base de datos
    try:
        # Convertir el string a ObjectId si es necesario
        if isinstance(user_id, str):
            user_id = ObjectId(user_id)
    except Exception:
        raise credentials_exception
    
    user = await User.find_one({"_id": user_id})
    
    if user is None:
        raise credentials_exception
    
    return user