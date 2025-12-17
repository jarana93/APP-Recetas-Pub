# Estado Actual del Proyecto: APP-Recetas

## Descripción General
Aplicación backend para la gestión de recetas de cocina, construida con **FastAPI** y **MongoDB**. La aplicación permite a los usuarios registrarse para crear y gestionar sus propias recetas, mientras que la funcionalidad de búsqueda y visualización es pública.

## Stack Tecnológico
- **Lenguaje**: Python 3.x
- **Framework Web**: FastAPI
- **Base de Datos**: MongoDB (usando Beanie ODM y Motor driver)
- **Validación de Datos**: Pydantic v2
- **Autenticación**: JWT (JSON Web Tokens) con `python-jose` y `passlib` (bcrypt)
- **Testing**: Pytest, Httpx

## Funcionalidades Implementadas

### 1. Gestión de Usuarios (Autenticación)
- **Registro de Usuario** (`POST /users/register`): Permite crear una nueva cuenta con username, email y contraseña.
- **Login** (`POST /users/login`): Autentica al usuario y devuelve un token de acceso.

### 2. Gestión de Recetas
#### Accesibles Públicamente (Sin Autenticación)
- **Buscar Recetas** (`GET /recipes/search`): Búsqueda avanzada por:
    - Nombre de la receta.
    - Ingredientes (cantidad y unidad).
    - Tipo de cocina (tags).
- **Contar Recetas** (`GET /recipes/num_recetas`): Devuelve el número total de recetas en el sistema.

#### Requieren Autenticación
- **Crear Receta** (`POST /recipes/`):
    - Permite a un usuario logueado crear una nueva receta.
    - Asocia automáticamente la receta al ID del usuario creador.
    - Campos: nombre, descripción, tipo de cocina, ingredientes, pasos.
- **Actualizar Receta** (`PATCH /recipes/recipes/{recipe_id}`):
    - Permite modificar una receta existente.
    - **Regla de Negocio**: Solo el creador de la receta puede editarla.
- **Eliminar Receta** (`DELETE /recipes/recipes/{recipe_id}`):
    - Elimina una receta de la base de datos.
    - **Regla de Negocio**: Solo el creador de la receta puede eliminarla.

## Modelos de Datos

### Usuario
- `username`: String
- `email`: String (único)
- `hashed_password`: String

### Receta
- `nombre`: String
- `descripcion`: String (Opcional)
- `tipo_cocina`: Lista de Strings (Tags)
- `ingredientes`: Diccionario (Nombre ingrediente -> {cantidad, unidad})
- `pasos`: Diccionario (Paso -> Descripción)
- `username`: String (Autor)
- `usuario_id`: ObjectId (Referencia al autor)

## Notas Técnicas / Deuda Técnica
- **Rutas Anidadas**: Se ha detectado que las rutas de actualización y eliminación tienen un prefijo duplicado (`/recipes/recipes/...`).
- **Estructura de Datos**: Los `pasos` y algunos `ingredientes` se manejan como Diccionarios, lo que puede requerir estandarización para el frontend.
