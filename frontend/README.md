# Find-Out — Frontend

React 19 + Redux Toolkit + React Router 7 single-page application, built with Vite 8. It is the frontend of the Find-Out hotel CRUD app — see the root `README.md` for the full project, and `backend/README.md` for the API it calls.

## Features

- Hotel list as a card grid, with image, title, price in INR, and short description
- Search by hotel title, from the top bar
- Min / max price filter behind a Filter button
- Pagination through a reusable `Pagination` component (8 hotels per page)
- Detail page on card click, with full details and a Google Maps embed from the hotel's latitude and longitude
- Single reusable Add / Edit form with image upload and preview
- Frontend validation: price greater than 0, latitude −90 to 90, longitude −180 to 180, image required when adding
- Page titles and meta descriptions with React Helmet Async

## Run it

```bash
npm install
npm run dev      # http://localhost:5173/
```

The backend must be running on http://localhost:5000 — the frontend calls `http://localhost:5000/api/hotels`. See `backend/README.md` for the backend setup.

Other commands:

```bash
npm run build    # production build
npm run preview  # serve the build
npm run lint     # Oxlint
```

## Structure

```
src/
├── api/hotels.js            # API calls (fetch, FormData for create/update)
├── app/store.js             # Redux store (reducer key: hotels)
├── features/hotels/
│   └── hotelsSlice.js       # Thunks: fetchHotelsList, fetchHotelById,
│                            #   createNewHotel, updateHotelById, deleteHotelById
├── components/
│   ├── HotelCard.jsx        # Card: image, title, price, description, Edit/Delete
│   └── Pagination.jsx       # Numbered page buttons
└── pages/
    ├── HotelList.jsx        # Search, price filter, grid, pagination
    ├── HotelDetails.jsx     # Full details + map
    └── HotelFormPage.jsx    # Add / Edit form
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Hotel list |
| `/hotels/:id` | Hotel detail |
| `/add` | Add hotel |
| `/edit/:id` | Edit hotel |
