import { createBrowserRouter } from 'react-router-dom'
import { NotFoundPage } from './not-found'

/** Lazy route helper: each screen becomes its own chunk. */
const page = (load: () => Promise<{ Component: React.ComponentType }>) => ({ lazy: load })

export const router = createBrowserRouter([
  // Public marketing website (front door for everyone).
  {
    path: '/',
    errorElement: <NotFoundPage />,
    ...page(async () => ({ Component: (await import('@/features/site/site-layout')).SiteLayout })),
    children: [
      { index: true, ...page(async () => ({ Component: (await import('@/features/site/home-page')).HomePage })) },
      { path: 'about', ...page(async () => ({ Component: (await import('@/features/site/about-page')).AboutPage })) },
      { path: 'services', ...page(async () => ({ Component: (await import('@/features/site/services-page')).ServicesPage })) },
      { path: 'services/:slug', ...page(async () => ({ Component: (await import('@/features/site/service-detail-page')).ServiceDetailPage })) },
      { path: 'locations', ...page(async () => ({ Component: (await import('@/features/site/locations-page')).LocationsPage })) },
      { path: 'contact', ...page(async () => ({ Component: (await import('@/features/site/contact-page')).ContactPage })) },
    ],
  },

  { path: '*', element: <NotFoundPage /> },
])
