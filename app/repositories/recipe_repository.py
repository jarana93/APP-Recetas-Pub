from app.models.recipe import Recipe, IngredientInfo
from typing import List, Optional, Dict, Any

class RecipeRepository:
    @staticmethod
    async def create_recipe(data: dict) -> Recipe:
        receta = Recipe(**data)
        return await receta.insert()

    @staticmethod
    async def search_recipes(
        nombre: Optional[str] = None, 
        ingredientes: Optional[Dict[str, IngredientInfo]] = None,
        tipo_cocina: Optional[List[str]] = None,
        max_tiempo_preparacion: Optional[int] = None,
        username: Optional[str] = None
    ) -> List[Recipe]:
        query = {}
        if nombre:
            # Búsqueda case-insensitive parcial
            query["nombre"] = {"$regex": nombre, "$options": "i"}
        
        if tipo_cocina:
             # $in busca si al menos uno de los valores está en la lista tipo_cocina
            query["tipo_cocina"] = {"$in": tipo_cocina}
            
        if ingredientes:
             # Búsqueda por ingredientes
             for nombre_ing, info in ingredientes.items():
                 # Validar existencia del ingrediente
                 query[f"ingredientes.{nombre_ing}"] = {"$exists": True}
                 # Si se especifica cantidad, buscar mayor o igual ($gte)
                 if info.cantidad:
                     query[f"ingredientes.{nombre_ing}.cantidad"] = {"$gte": info.cantidad}

        if max_tiempo_preparacion is not None:
            query["tiempo_preparacion"] = {"$lte": max_tiempo_preparacion}
        
        if username:
            query["username"] = {"$regex": username, "$options": "i"}
                     
        return await Recipe.find(query).to_list()

    @staticmethod
    async def count_recipes():
        count = await Recipe.find().count()
        return count

    @staticmethod
    async def get_random_recipes(limit: int = 3) -> List[Recipe]:
        pipeline = [{"$sample": {"size": limit}}]
        collection = Recipe.get_pymongo_collection()
        cursor = collection.aggregate(pipeline)
        return await cursor.to_list(length=limit)