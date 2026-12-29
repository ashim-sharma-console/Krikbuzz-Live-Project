const defaultApiUrl = import.meta.env.PROD
  ? "https://krikbuzz-live-project-s4ez.onrender.com"
  : "http://localhost:8000";

const isLoopbackUrl = (value) => {
  if (!value) return false;

  try {
    return ["localhost", "127.0.0.1", "::1"].includes(new URL(value).hostname);
  } catch {
    return false;
  }
};

const configuredApiUrl = import.meta.env.VITE_API_URL;
const configuredWsUrl = import.meta.env.VITE_WS_URL;

export const API_BASE_URL = (
  import.meta.env.PROD && isLoopbackUrl(configuredApiUrl)
    ? defaultApiUrl
    : configuredApiUrl || defaultApiUrl
).replace(/\/+$/, "");

export const WS_BASE_URL = (
  import.meta.env.PROD && isLoopbackUrl(configuredWsUrl)
    ? API_BASE_URL
    : configuredWsUrl || API_BASE_URL
);
