# RecetasApp - Fullstack Recipe Manager

Este proyecto consta de un backend desarrollado con **FastAPI** (Python) y un frontend desarrollado con **Next.js** (TypeScript).

## 🚀 Cómo empezar

### 1. Backend (FastAPI)
El servidor de API se encuentra en la raíz del proyecto.

**Requisitos:** Python 3.10+, Virtualenv.

```powershell
# 1. Activar el entorno virtual (Windows)
.\venv\Scripts\activate

# 2. Instalar dependencias (si es necesario)
pip install -r requirements.txt

# 3. Lanzar el servidor
python main.py
```
> El servidor estará disponible en [http://localhost:8000](http://localhost:8000)

---

### 2. Frontend (Next.js)
La interfaz de usuario se encuentra en la carpeta `/frontend`.

**Requisitos:** Node.js LTS.

```powershell
# 1. Entrar en la carpeta del frontend
cd frontend

# 2. Instalar dependencias (solo la primera vez)
npm install

# 3. Lanzar en modo desarrollo
npm run dev
```
> La aplicación estará disponible en [http://localhost:3000](http://localhost:3000)

---
## Desarrollo local

make dev

## 🛠️ Notas sobre el entorno (Windows)

Si al ejecutar `npm` recibes el error `command not found`, asegúrate de:
1. **Reiniciar tu terminal**: Después de instalar Node.js, es necesario cerrar y abrir de nuevo la terminal (o el editor como VS Code) para que reconozca los nuevos comandos.
2. **Verificar PATH**: Node.js suele instalarse en `C:\Program Files\nodejs`. Si el error persiste, puede que necesites añadir esa ruta a tus Variables de Entorno.

## 📁 Estructura del Proyecto

- `/app`: Código fuente del backend (routers, models, services).
- `/frontend`: Código fuente de la interfaz web (Next.js).
- `/static`: Archivos estáticos del backend (imágenes subidas).
- `/tests`: Pruebas automatizadas del backend.
