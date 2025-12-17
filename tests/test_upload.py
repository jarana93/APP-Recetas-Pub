import pytest
from httpx import AsyncClient
import os
import shutil

UPLOAD_DIR = "static/images"

@pytest.fixture(autouse=True)
def clean_upload_dir():
    # Setup: Ensure dir exists
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    yield
    # Teardown: Clean up created files (optional, maybe keep for inspection if failed)
    # For now, let's keep them or clean specific test files if we knew their names.
    # But since we use UUIDs, it's hard to know which one.
    # We can clean the whole dir if it's a test env.
    pass

@pytest.mark.asyncio
async def test_upload_image(client: AsyncClient):
    # Create a dummy image file
    file_content = b"fake image content"
    files = {"file": ("test.jpg", file_content, "image/jpeg")}
    
    response = await client.post("/upload/image", files=files)
    
    assert response.status_code == 200
    data = response.json()
    assert "url" in data
    assert data["url"].startswith("/static/images/")
    
    # Verify file exists
    filename = data["url"].split("/")[-1]
    assert os.path.exists(f"{UPLOAD_DIR}/{filename}")

@pytest.mark.asyncio
async def test_upload_invalid_file_type(client: AsyncClient):
    file_content = b"text content"
    files = {"file": ("test.txt", file_content, "text/plain")}
    
    response = await client.post("/upload/image", files=files)
    
    assert response.status_code == 400
    assert response.json()["detail"] == "El archivo debe ser una imagen (image/*)"
