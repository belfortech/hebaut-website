# Al Ahmari Used Cars — Marketing Website

The public, unauthenticated front door: Home, About, Services (+ detail pages),
Locations, Contact. It talks to the Laravel API only for the public contact form.

This is a standalone Vite + React app, separate from the customer/staff portal
(see `../dashboard`).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
```

The dev server proxies `/api` to the Laravel backend
(`VITE_API_PROXY_TARGET`, default `http://127.0.0.1:8000`).

## Linking to the portal

"Login" / "Portal" / "Client login" / "Staff login" open the separate dashboard
app. Set its origin when the apps are on different domains:

```bash
# .env or deploy env
VITE_DASHBOARD_URL=https://app.hebautogroup.com
```

Left empty, those links stay same-origin relative (`/customer/login`, …), which
works behind a single reverse proxy or in dev when the dashboard runs on the same
host. In local dev the two apps are on different ports, so start the website with:

```bash
VITE_DASHBOARD_URL=http://localhost:5174 npm run dev
```

## Build

```bash
npm run build      # -> dist/
```
