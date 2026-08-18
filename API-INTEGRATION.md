# Himachal Cottages Public Website — FastAPI Integration

## 1. Configure API URL

```bash
cp .env.local.example .env.local
```

Default:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api/v1
```

## 2. Run FastAPI backend

```bash
uvicorn app.main:app --reload --port 8000
```

The backend CORS configuration must allow:

```txt
http://localhost:3000
```

## 3. Run website

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Bound API endpoints

- `GET /villas/`
- `GET /villa-images/`
- `GET /locations/`
- `GET /nearby-places/?active_only=true`
- `GET /amenities/?active_only=true`
- `GET /floor-plans/?active_only=true`
- `POST /enquiries/`
- `POST /site-visits/`

## Public data requirements

For the richest UI, create:

- active villas with price, beds, bathrooms and `location_id`
- one primary image for each villa
- active amenities
- floor plans with image/PDF URLs
- one active project location
- nearby places
