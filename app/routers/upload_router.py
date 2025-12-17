import os
import shutil
import uuid
from fastapi import APIRouter, UploadFile, File, HTTPException, status
from typing import Dict

router = APIRouter(prefix="/upload", tags=["Upload"])

UPLOAD_DIR = "static/images"

# Ensure upload directory exists
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/image", response_model=Dict[str, str])
async def upload_image(file: UploadFile = File(...)):
    """
    Sube una imagen al servidor y devuelve la URL relativa.
    Valida que el archivo sea una imagen.
    """
    
    # Validar Content-Type
    if not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El archivo debe ser una imagen (image/*)"
        )
    
    # Generar nombre único
    file_extension = file.filename.split(".")[-1] if "." in file.filename else "jpg"
    filename = f"{uuid.uuid4()}.{file_extension}"
    file_path = f"{UPLOAD_DIR}/{filename}"
    
    # Guardar archivo
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al guardar la imagen: {str(e)}"
        )
    
    # Devolver URL relativa
    return {"url": f"/static/images/{filename}"}
