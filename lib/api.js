const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "http://127.0.0.1:8000/api/v1";


async function request(
  path,
  options = {}
) {
  const headers = {
    ...(options.headers || {}),
  };

  if (
    options.body &&
    !(options.body instanceof FormData)
  ) {
    headers["Content-Type"] =
      "application/json";
  }

  const response = await fetch(
    `${API_BASE_URL}${path}`,
    {
      ...options,
      headers,
      cache: options.cache || "no-store",
    }
  );

  if (!response.ok) {
    let message = `Request failed (${response.status})`;

    try {
      const body = await response.json();

      message =
        typeof body.detail === "string"
          ? body.detail
          : JSON.stringify(
              body.detail || body
            );
    } catch {
      // Keep default message.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const api = {
  settings: () =>
    request("/settings/"),

  villas: () =>
    request("/villas/"),

  villaDetail: (slug) =>
    request(`/public/villas/${slug}`),

  publicLocations: () =>
    request("/public/locations/"),

  publicLocationDetail: (locationId) =>
    request(`/public/locations/${locationId}`),

  villaImages: () =>
    request("/villa-images/"),

  locations: () =>
    request("/locations/"),

  nearbyPlaces: () =>
    request("/nearby-places/?active_only=true"),

  amenities: () =>
    request("/amenities/?active_only=true"),

  floorPlans: () =>
    request("/floor-plans/?active_only=true"),

  createEnquiry: (payload) =>
    request("/enquiries/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  createSiteVisit: (payload) =>
    request("/site-visits/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
export {
  API_BASE_URL,
  request,
};