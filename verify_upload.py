import requests

url = "http://localhost:8000/upload/image"
files = {'file': ('test_image.txt', open('test_image.txt', 'rb'), 'image/txt')}

# The backend expects image/*, so I should probably fake the content type or use a real image.
# upload_router.py checks: if not file.content_type.startswith("image/"):
# So I must send image/png or similar.

files = {'file': ('test_image.png', b'fake image content', 'image/png')}

try:
    response = requests.post(url, files=files)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")
