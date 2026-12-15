import type { Role } from '@/stores/session'

/**
 * Links to the customer/staff portal, which is a separate app (the dashboard).
 *
 * Set VITE_DASHBOARD_URL to the portal's origin (e.g. "https://app.hebautogroup.com")
 * when the two apps are deployed on different domains. Left empty, links stay
 * same-origin relative, which works behind a single reverse proxy or in dev.
 */
const DASHBOARD_URL = (import.meta.env.VITE_DASHBOARD_URL ?? '').replace(/\/+$/, '')

export function dashboardUrl(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${DASHBOARD_URL}${clean}`
}

/** Where each role lands in the portal (mirrors the dashboard app's own routing). */
export const homeFor = (role: Role | null) =>
  role === 'admin' ? '/dashboard' : role === 'customer' ? '/customer/dashboard' : '/'
