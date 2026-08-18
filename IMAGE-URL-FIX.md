# Image URL fix

Create `.env.local` in the frontend project root:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api/v1
NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:8000
```

Restart the frontend after changing environment variables:

```bash
npm run dev
```

The backend must expose uploaded files from `/uploads` using FastAPI `StaticFiles`.
