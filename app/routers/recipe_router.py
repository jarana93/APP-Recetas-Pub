from typing import List, Optional, Dict,Any
from fastapi import APIRouter, Depends, HTTPException, status
from beanie import Document, Indexed, PydanticObjectId

from app.schemas.recipe import RecipeCreate, RecipeUpdate, RecipeResponse
from app.schemas.user import UserRead
from app.services.recipe_service import RecipeService
from app.models.recipe import IngredientInfo, Recipe
from app.models.user import User
from app.core.security import get_current_user

router = APIRouter(prefix="/recipes", tags=["Recipes"])

@router.post("/", response_model=RecipeResponse)
async def create_recipe(recipe: RecipeCreate, current_user: User = Depends(get_current_user)):
    data = recipe.model_dump()
    data["usuario_id"] = current_user.id
    recipe_obj = await RecipeService.create_recipe(data)
    # Convertir ObjectId a string para la respuesta
    recipe_id_str = str(recipe_obj.id)
    return {
        "id": recipe_id_str,
        "_id": recipe_id_str,
        "nombre": recipe_obj.nombre,
        "descripcion": recipe_obj.descripcion,
        "tipo_cocina": recipe_obj.tipo_cocina,
        "ingredientes": recipe_obj.ingredientes,
        "pasos": recipe_obj.pasos,
        "tiempo_preparacion": recipe_obj.tiempo_preparacion,
        "username": recipe_obj.username,
        "image_url": recipe_obj.image_url,
        "usuario_id": str(recipe_obj.usuario_id) if recipe_obj.usuario_id else None
    }
 
@router.get("/search")
async def search_recipes(
    nombre: Optional[str] = None, 
    ingredientes: Optional[Dict[str, IngredientInfo]] = None,
    tipo_cocina: Optional[List[str]] = None,
    max_tiempo_preparacion: Optional[int] = None
    ):
    return await RecipeService.search(nombre, ingredientes, tipo_cocina, max_tiempo_preparacion)

@router.get("/num_recetas")
async def num_recetas():
    return await RecipeService.count()

@router.patch("/{recipe_id}", response_model=Recipe)
async def update_recipe(
    recipe_id: PydanticObjectId,
    recipe_update: RecipeUpdate,
    current_user: User = Depends(get_current_user)
) -> Any:
    """
    Actualiza una receta existente.
    Solo permite la actualización si el usuario actual es el creador de la receta.
    """
    
    # 1. Buscar la receta en la BBDD
    recipe = await Recipe.get(recipe_id)
    
    # 2. Verificar si existe
    if not recipe:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Receta no encontrada"
        )
        
    # 3. VERIFICACIÓN DE SEGURIDAD (Authorization)
    # Comparamos el ID del dueño de la receta con el ID del usuario logueado
    if recipe.username != current_user.username:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permisos para editar esta receta"
        )

    # 4. Preparar datos de actualización
    # exclude_unset=True es CRUCIAL: ignora los campos que el usuario no envió
    update_data = recipe_update.model_dump(exclude_unset=True)

    # Si no hay datos para actualizar, devolvemos la receta tal cual
    if not update_data:
        return recipe

    # 5. Aplicar cambios y guardar en Mongo
    # Usamos el operador $set de Mongo para ser eficientes
    await recipe.set(update_data)
    
    # 6. Devolver la receta actualizada
    return recipe

@router.delete("/{recipe_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_recipe(
    recipe_id: PydanticObjectId,
    current_user: User = Depends(get_current_user)
):
    """
    Elimina una receta.
    Reglas:
    1. La receta debe existir.
    2. El usuario autenticado debe ser el dueño (owner_id).
    """
    
    # 1. Buscar la receta
    recipe = await Recipe.get(recipe_id)
    
    # 2. Validar existencia
    if not recipe:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="La receta no existe."
        )
        
    # 3. VERIFICACIÓN DE SEGURIDAD (Ownership Check)
    # Comparamos PydanticObjectId con PydanticObjectId
    if recipe.username != current_user.username:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permiso para eliminar esta receta."
        )

    # 4. Eliminar el documento de MongoDB
    await recipe.delete()
    
    # 5. Retornar respuesta vacía (204 No Content)
    # Al definir status_code=204 en el decorador, FastAPI sabe que no debe esperar un return
    return None