export function normalizeApiBaseUrl(baseUrl) {
  return baseUrl.trim().replace(/\/+$/, "").replace(/(?:\/api)+$/i, "");
}
