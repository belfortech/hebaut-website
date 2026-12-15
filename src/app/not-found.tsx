import { Link, useRouteError } from 'react-router-dom'

/** 404 and unexpected route errors for the marketing website. */
export function NotFoundPage() {
  const error = useRouteError() as { status?: number; message?: string } | undefined
  const is404 = !error || error.status === 404
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-canvas px-6 text-center">
      <img src="/images/logo.png" alt="Al Ahmari Used Cars" className="h-16 w-auto" />
      <p className="mt-10 font-display text-[64px] leading-none font-semibold text-brand-500">{is404 ? '404' : 'Oops'}</p>
      <h1 className="mt-3 text-[20px] font-semibold">{is404 ? 'We couldn’t find that page' : 'Something went wrong'}</h1>
      <p className="mt-2 max-w-md text-[14px] text-slate-500">
        {is404 ? 'The link may be broken or the page may have moved.' : error?.message || 'Please refresh the page or try again later.'}
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-600"
      >
        Go to home
      </Link>
    </div>
  )
}
