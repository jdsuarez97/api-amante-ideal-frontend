const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3001/amantes";

async function handleResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    const errorMessage =
      data?.message || "An unexpected error occurred while calling the API";
    throw new Error(errorMessage);
  }

  return data;
}

export async function crearAmante(payload) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  return handleResponse(response);
}

export async function buscarAmantesPorInteres(interes) {
  const url = `${API_URL}?interes=${encodeURIComponent(interes)}`;
  const response = await fetch(url, {
    method: "GET"
  });

  return handleResponse(response);
}
