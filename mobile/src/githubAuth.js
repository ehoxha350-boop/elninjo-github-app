import { Platform } from "react-native";

import { apiBaseUrl } from "./api";

// The OAuth routes live on the GitHub App worker, published on the sibling port
// (8787 → 8788). EXPO_PUBLIC_GITHUB_API_URL overrides the derived URL.
function githubApiBaseUrl() {
  const configured = process.env.EXPO_PUBLIC_GITHUB_API_URL;
  if (configured) return configured.replace(/\/$/, "");
  return apiBaseUrl()
    .replace("://8787-", "://8788-")
    .replace(/^(https?:\/\/[^/:]+):8787$/, "$1:8788");
}

// Sends the whole window to the worker's GitHub OAuth start route. GitHub
// returns to the worker, which redirects back to this origin with the result in
// the URL fragment. No popup, so it also works inside the preview iframe.
export function startGithubSignIn() {
  if (Platform.OS !== "web") return;
  window.location.href = `${githubApiBaseUrl()}/auth/github/start?return=${encodeURIComponent(
    window.location.origin
  )}`;
}

// Reads #github_user=<json> or #github_error=<message> left by the worker,
// clears it from the address bar, and returns { user } or { error }.
export function readGithubAuthResult() {
  if (typeof window === "undefined" || !window.location.hash) return null;

  const params = new URLSearchParams(window.location.hash.slice(1));
  const userJson = params.get("github_user");
  const error = params.get("github_error");
  if (!userJson && !error) return null;

  window.history.replaceState(null, "", window.location.pathname + window.location.search);

  if (userJson) {
    try {
      return { user: JSON.parse(userJson) };
    } catch {
      return { error: "Could not read the GitHub profile." };
    }
  }
  return { error };
}
