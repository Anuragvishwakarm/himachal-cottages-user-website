# Himachal Cottages User Website

## 1. Backend start

From the FastAPI backend folder:

```bash
source venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

Backend must expose uploaded media:

```python
from fastapi.staticfiles import StaticFiles

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")
```

## 2. Frontend environment

```bash
cp .env.local.example .env.local
```

`.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api/v1
NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:8000
```

## 3. Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Connected APIs

- `GET /villas/`
- `GET /villa-images/`
- `GET /locations/`
- `GET /nearby-places/?active_only=true`
- `GET /amenities/?active_only=true`
- `GET /floor-plans/?active_only=true`
- `POST /enquiries/`
- `POST /site-visits/`

Uploaded paths such as `/uploads/villas/example.webp` are automatically resolved against the FastAPI server.
