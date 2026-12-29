const defaultApiUrl = import.meta.env.PROD
  ? "https://krikbuzz-live-backend.onrender.com"
  : "http://localhost:8000";

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || defaultApiUrl
).replace(/\/+$/, "");

export const WS_BASE_URL = import.meta.env.VITE_WS_URL || API_BASE_URL;
