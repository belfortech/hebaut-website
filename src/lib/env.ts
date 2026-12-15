/** Runtime configuration, read once from Vite env vars. */
const rawBase = import.meta.env.VITE_API_BASE_URL ?? '/api'

export const env = {
  /** API origin, always without a trailing slash (e.g. "/api" or "https://api.hebautogroup.com"). */
  apiBaseUrl: rawBase.replace(/\/+$/, ''),
} as const
