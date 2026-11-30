const API_BASE = "http://localhost:5000/api/hotels";

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    const message = data.details
      ? data.details.map((d) => d.message).join(" ")
      : data.error || "Something went wrong";
    throw new Error(message);
  }
  return data;
}

// GET /api/hotels?search=&minPrice=&maxPrice=&limit=10&offset=0
export async function fetchHotels({ search = "", minPrice = "", maxPrice = "", limit = 10, offset = 0 } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (minPrice !== "") params.set("minPrice", minPrice);
  if (maxPrice !== "") params.set("maxPrice", maxPrice);
  params.set("limit", limit);
  params.set("offset", offset);
  const res = await fetch(`${API_BASE}?${params}`);
  return handleResponse(res);
}

// GET /api/hotels/:id
export async function fetchHotel(id) {
  const res = await fetch(`${API_BASE}/${id}`);
  return handleResponse(res);
}

// POST /api/hotels — formData must include image, title, description, latitude, longitude, price
export async function createHotel(formData) {
  const res = await fetch(API_BASE, { method: "POST", body: formData });
  return handleResponse(res);
}

// PUT /api/hotels/:id — formData, image optional
export async function updateHotel(id, formData) {
  const res = await fetch(`${API_BASE}/${id}`, { method: "PUT", body: formData });
  return handleResponse(res);
}

// DELETE /api/hotels/:id
export async function deleteHotel(id) {
  const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
  return handleResponse(res);
}