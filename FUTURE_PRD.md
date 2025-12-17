# PRD Simplificado: Evolución de APP-Recetas

## 1. Objetivo del Proyecto
Mejorar la aplicación actual de recetas ("APP-Recetas") para convertirla en una plataforma social y funcional más completa. El objetivo es mantener la base sólida actual (FastAPI + MongoDB) e iterar añadiendo funcionalidades que aporten valor a los usuarios (cocineros y exploradores).

## 2. Principios de Diseño
- **Acceso Híbrido**:
  - **Público**: Cualquiera puede ver, buscar y explorar recetas.
  - **Privado**: Solo usuarios registrados pueden crear, editar, eliminar y realizar acciones sociales (comentar, guardar).
- **Escalabilidad**: Mantener el código modular (Services, Repositories, Routers).

## 3. Funcionalidades Actuales (Base)
- Autenticación JWT.
- CRUD básico de Recetas (con propiedad de usuario).
- Búsqueda por ingredientes y tipos.

## 4. Nuevas Funcionalidades Solicitadas (Roadmap)

### A. Mejora del Contenido de Receta
1.  **Gestión de Imágenes**:
    - Integrar subida de imágenes para la portada de la receta (URL o almacenamiento).
2.  **Metadatos Estructurados**:
    - Añadir campos: `tiempo_preparacion` (minutos).
3.  **Filtrado Avanzado**:
    - Filtrar búsqueda por tiempo máximo.

### B. Experiencia Social (Prioridad Alta)
1.  **Sistema de Valoraciones y Reseñas**:
    - Los usuarios registrados deben poder puntuar (1-5 estrellas) y comentar recetas de otros.
    - Calcular el promedio de estrellas para cada receta.
2.  **Favoritos / Guardados**:
    - Endpoint para marcar una receta como "Favorita".
    - Ver lista de "Mis Recetas Favoritas".
3.  **Perfiles de Usuario Públicos**:
    - Ver perfil de un creador con su lista de recetas publicadas.

### C. Utilidades para el Usuario
1.  **Lista de la Compra**:
    - Generar una lista de ingredientes a partir de una o varias recetas seleccionadas.

## 5. Requisitos Técnicos
- **Base de Datos**: Continuar usando MongoDB con Beanie.
- **Backend**: FastAPI.
- **Documentación**: Mantener OpenAPI (Swagger) actualizado.
- **Tests**: Añadir tests para cada nueva funcionalidad crítica.

## 6. Instrucciones para el Agente de IA
Toma este documento como guía para proponer implementaciones de código. Puedes abordar las funcionalidades una por una. Comienza proponiendo los cambios en el modelo de datos (`models/`) y los esquemas (`schemas/`) antes de implementar la lógica de negocio (`services/`) y los endpoints (`routers/`).
