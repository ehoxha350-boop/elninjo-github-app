const FALLBACK_BASE_URL = "http://localhost:8787";

export function apiBaseUrl() {
  const configured = process.env.EXPO_PUBLIC_API_URL;
  if (configured) return configured.replace(/\/$/, "");

  // On the web the API is published on the sibling port host (3000-… → 8787-…).
  if (typeof window !== "undefined" && window.location?.hostname) {
    const host = window.location.hostname.replace(/^3000-/, "8787-");
    if (host !== window.location.hostname) {
      return `${window.location.protocol}//${host}`;
    }
  }

  return FALLBACK_BASE_URL;
}

async function request(path, { method = "GET", body, token } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(apiBaseUrl() + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(data?.error || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

export const listPublishedPosts = () => request("/posts");

export const listAllPosts = (token) => request("/posts?all=1", { token });

export const createPost = (input, token) =>
  request("/posts", { method: "POST", body: input, token });

export const updatePost = (slug, input, token) =>
  request(`/posts/${encodeURIComponent(slug)}`, {
    method: "PUT",
    body: input,
    token,
  });

export const deletePost = (slug, token) =>
  request(`/posts/${encodeURIComponent(slug)}`, { method: "DELETE", token });

export function formatDate(value) {
  if (!value) return "";
  const iso = value.includes("T") ? value : `${value.replace(" ", "T")}Z`;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
