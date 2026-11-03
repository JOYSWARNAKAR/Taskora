import { API_BASE_URL } from "../utils/constants";

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}, token) {
    const config = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config);
      const data =
        response.status === 204 ? null : await response.json().catch(() => null);

      if (!response.ok) {
        const validationErrors = Array.isArray(data?.errors)
          ? data.errors.flatMap((item) =>
              typeof item?.msg === "string" ? [item.msg] : [],
            )
          : [];
        throw new Error(
          validationErrors.join(". ") || data?.message || "API request failed",
        );
      }

      return data;
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }

  get(endpoint, token) {
    return this.request(endpoint, {}, token);
  }

  post(endpoint, data, token) {
    return this.request(
      endpoint,
      {
        method: "POST",
        body: JSON.stringify(data),
      },
      token,
    );
  }

  put(endpoint, data, token) {
    return this.request(
      endpoint,
      {
        method: "PUT",
        body: JSON.stringify(data),
      },
      token,
    );
  }

  delete(endpoint, token) {
    return this.request(
      endpoint,
      {
        method: "DELETE",
      },
      token,
    );
  }
}

export const apiService = new ApiService();
