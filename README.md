# Find-Out — Hotel List Page (CRUD)

A responsive hotel listing application with full CRUD, built as an interview task for **Namlatech India Pvt Ltd**.

Users can browse hotels as cards, search by title, filter by price, and view a hotel's full details with its location on a map. Hotels can be added, edited, and deleted through a single reusable form with image upload and preview.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Redux Toolkit, React Router 7, Vite 8 |
| Backend | Node.js 20+, Express 4, PostgreSQL, native SQL (no ORM) |
| Uploads | Multer, images stored on the local server |
| Database | PostgreSQL (Neon in development) |
| SEO | React Helmet Async |

## Features

- **Hotel list** — card grid (not a table) with image, title, price in INR, and short description
- **Search** — by hotel title, from the top bar
- **Price filter** — min / max price behind a Filter button, with its space reserved so the cards never move
- **Pagination** — reusable `Pagination` component, 8 hotels per page
- **Detail page** — click a card for full details and a Google Maps embed from the hotel's latitude and longitude
- **Add / Edit form** — one reusable form with image upload and preview, title, description (text area), latitude, longitude, and price
- **Validation** — price must be greater than 0, latitude −90 to 90, longitude −180 to 180, image required when adding
- **Delete** — confirm dialog, success alert, and the page steps back if the last hotel on a page was deleted
- **SEO** — page titles and meta descriptions with React Helmet

## Project structure

```
Find-Out/
├── backend/                 # Express API, native SQL, local image storage
│   ├── src/
│   │   ├── index.js         # Server, CORS, static /uploads, error handling
│   │   ├── db.js            # PostgreSQL pool (DATABASE_URL)
│   │   ├── routes/hotels.js # All 5 endpoints
│   │   ├── validation.js    # Field validation
│   │   └── upload.js        # Multer storage, file filter, safe deletion
│   ├── schema.sql           # Hotels table + indexes
│   ├── seed.js              # Seeds 12 hotels across India
│   └── uploads/             # Uploaded images (seed-*.jpg are placeholders)
├── frontend/                # Vite + React + Redux SPA
│   └── src/
│       ├── api/hotels.js            # API calls (fetch, FormData)
│       ├── app/store.js             # Redux store (reducer key: hotels)
│       ├── features/hotels/         # hotelsSlice — thunks + reducers
│       ├── components/              # HotelCard, Pagination
│       └── pages/                   # HotelList, HotelDetails, HotelFormPage
└── README.md
```

## Getting started

### Prerequisites

- Node.js 20 or later
- A PostgreSQL database (local PostgreSQL 16, or a Neon database — `DATABASE_URL` in `backend/.env`)

### 1. Backend — http://localhost:5000

```bash
cd backend
npm install
cp .env.example .env
# Set DATABASE_URL in .env (Neon or local Postgres)
npm run db:setup
npm run seed
npm run dev
```

Health check: `GET http://localhost:5000/health`
List: `GET http://localhost:5000/api/hotels`

### 2. Frontend — http://localhost:5173

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173/ (or http://127.0.0.1:5173/) in the browser. Both servers must be running: the frontend calls the API on port 5000.

Other frontend commands: `npm run build` (production build), `npm run lint` (Oxlint), `npm run preview` (serve the build).

## API

Base URL: `http://localhost:5000` — CORS allows `http://localhost:5173` (Vite) and `http://localhost:3000` (CRA).

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/hotels` | List with search, price range, and pagination |
| GET | `/api/hotels/:id` | One hotel (detail page) |
| POST | `/api/hotels` | Create (image required) |
| PUT | `/api/hotels/:id` | Update (image optional, keeps the old one if not sent) |
| DELETE | `/api/hotels/:id` | Delete the record and its image file |

### Hotel object

```json
{
  "id": 1,
  "title": "The Grand Marina",
  "description": "...",
  "latitude": 13.0827,
  "longitude": 80.2707,
  "price": 4999,
  "image_path": "/uploads/seed-grand-marina.jpg",
  "image_url": "http://localhost:5000/uploads/seed-grand-marina.jpg",
  "created_at": "2026-11-25T...",
  "updated_at": "2026-11-25T..."
}
```

Price is in **INR**. `image_url` can be used directly in `<img src>`.

### GET /api/hotels

Query params: `search` (title, case-insensitive), `minPrice`, `maxPrice`, `limit` (default 10, 1–100), `offset` (default 0).

```
GET /api/hotels?search=goa&minPrice=3000&maxPrice=8000&limit=8&offset=0
→ { "data": [...], "total": 1, "limit": 8, "offset": 0 }
```

### POST / PUT — multipart/form-data

The image field name is **`image`**. Other fields are sent as text.

| Field | Rule |
| --- | --- |
| title | Required, 2–200 characters |
| description | Required, max 5000 characters |
| latitude | Required, −90 to 90 |
| longitude | Required, −180 to 180 |
| price | Required, number greater than 0 (INR) |
| image | JPG / PNG / WebP, max 5 MB. Required on create, optional on edit. |

Success: POST → `201 { data: hotel }`, PUT → `200 { data: hotel }`.
Failure: `400 { error: "Validation failed.", details: [{ field, message }] }`.
Not found: `404 { error: "Hotel not found." }`.

```bash
curl -X POST http://localhost:5000/api/hotels \
  -F "title=Test Hotel" -F "description=A nice stay." \
  -F "latitude=13.0827" -F "longitude=80.2707" -F "price=2999" \
  -F "image=@/path/to/photo.jpg"
```

### DELETE /api/hotels/:id

```
→ 200 { "message": "Hotel deleted successfully.", "data": { ...deleted hotel } }
```

The image file is also deleted from `uploads/`. On PUT with a new image, the old file is deleted too.

## Seed data

`npm run seed` inserts 12 hotels across India, only if the table is empty. `npm run seed:force` clears the table and reseeds. Seed images are generated placeholders — replace them with real hotel photos by uploading through the API.

## Environment variables

Never commit `.env` or `.env.local` — they contain the database password.

| Variable | Where | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | `backend/.env` | PostgreSQL / Neon connection string |
| `PORT` | `backend/.env` | API port (default 5000) |
| `CORS_ORIGINS` | `backend/.env` | Allowed origins, comma-separated |
| `UPLOAD_DIR` | `backend/.env` | Image folder (default `uploads`) |
| `MAX_FILE_SIZE_MB` | `backend/.env` | Image size limit (default 5) |

## Notes

- The map on the detail page is a Google Maps embed built from the hotel's own latitude and longitude — it does not use the viewer's location.
- The sample UI in the task PDF is a layout reference only; the design here is original.
