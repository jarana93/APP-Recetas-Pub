.PHONY: dev backend frontend

BACKEND_DIR=app
FRONTEND_DIR=frontend
VENV_PYTHON=venv/Scripts/python

dev:
	@echo "🚀 Iniciando entorno de desarrollo..."
	trap 'kill 0' SIGINT SIGTERM; \
	echo "▶️ Backend FastAPI" && \
	./$(VENV_PYTHON) -m uvicorn app.main:app --reload & \
	echo "▶️ Frontend Node.js" && \
	cd $(FRONTEND_DIR) && npm run dev & \
	wait

backend:
	./$(VENV_PYTHON) -m uvicorn app.main:app --reload

frontend:
	cd $(FRONTEND_DIR) && npm run dev
