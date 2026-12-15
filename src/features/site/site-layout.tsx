import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Car, ChevronDown, Gavel, Mail, MapPin, Menu, Package, PhoneCall, Ship, Truck, Warehouse, X, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { dashboardUrl, homeFor } from '@/lib/nav'
import { cn } from '@/lib/utils'
import { useSession } from '@/stores/session'
import { Reveal } from './motion'

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Locations', to: '/locations' },
  { label: 'Contact', to: '/contact' },
]

/** The six services, surfaced in the desktop mega menu and the mobile drawer. */
const SERVICE_LINKS: { title: string; slug: string; blurb: string; icon: LucideIcon }[] = [
  { title: 'Car Sales', slug: 'car-sales', blurb: 'Vehicles sourced from North America', icon: Car },
  { title: 'Bid & Buy', slug: 'bid-buy', blurb: 'Copart, IAAI & Manheim auctions', icon: Gavel },
  { title: 'Warehousing', slug: 'warehousing', blurb: 'Secure storage & inventory', icon: Warehouse },
  { title: 'Towing', slug: 'towing', blurb: 'Lot-to-port vehicle transport', icon: Truck },
  { title: 'Auto Parts Shipping', slug: 'auto-parts-shipping', blurb: 'Parts shipped with your cars', icon: Package },
  { title: 'Port Clearance', slug: 'port-clearance', blurb: 'Customs handled end to end', icon: Ship },
]

/**
 * Desktop "Services" nav item with a hover/focus mega menu. Clicking the label
 * still navigates to the services index; hovering (or keyboard-focusing) reveals
 * the panel. A short close delay bridges the gap between trigger and panel.
 */
function ServicesMenu({ onDark }: { onDark: boolean }) {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => () => clearTimeout(closeTimer.current), [])

  const openNow = () => {
    clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const closeSoon = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpen(false), 120)
  }

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocus={openNow}
      onBlur={closeSoon}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <NavLink
        to="/services"
        className={({ isActive }) =>
          cn(
            'relative flex items-center gap-1 px-3 py-2 text-[14px] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-500 after:transition-transform after:duration-300 hover:after:scale-x-100',
            onDark ? 'text-white/80 hover:text-white' : 'hover:text-slate-900',
            isActive || open ? cn(onDark ? 'text-white' : 'text-brand-600', 'after:scale-x-100') : cn(onDark ? '' : 'text-slate-600', 'after:scale-x-0'),
          )
        }
        aria-expanded={open}
        aria-haspopup="true"
      >
        Services
        <ChevronDown className={cn('size-3.5 transition-transform duration-300', open && 'rotate-180')} aria-hidden />
      </NavLink>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 z-50 pt-3"
            role="menu"
          >
            <div className="w-[620px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_28px_70px_-28px_rgb(16_24_40/0.42)]">
              <div className="grid grid-cols-[1fr_216px]">
                {/* service grid */}
                <div className="grid grid-cols-2 gap-1 p-3">
                  {SERVICE_LINKS.map((s) => {
                    const Icon = s.icon
                    return (
                      <Link
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        role="menuitem"
                        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-50"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                          <Icon className="size-5" strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[14px] font-semibold text-slate-900">{s.title}</span>
                          <span className="mt-0.5 block text-[12px] leading-snug text-slate-500">{s.blurb}</span>
                        </span>
                      </Link>
                    )
                  })}
                </div>

                {/* promo rail */}
                <div className="relative flex flex-col justify-between overflow-hidden bg-ink-900 p-5 text-white">
                  <div className="pointer-events-none absolute -top-10 -right-8 size-32 rounded-full bg-brand-500/25 blur-2xl" aria-hidden />
                  <div className="relative">
                    <Kicker dark>Full chain</Kicker>
                    <h3 className="mt-3 font-display text-[17px] leading-snug font-semibold text-white">Auction to your door, one team</h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-white/60">One service or the whole journey — North America to the UAE.</p>
                  </div>
                  <div className="relative mt-5 space-y-2">
                    <Link to="/contact" className="flex items-center justify-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand-600">
                      Get a quote <ArrowRight className="size-3.5" />
                    </Link>
                    <Link to="/services" className="flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-4 py-2.5 text-[13px] font-semibold text-white/80 transition hover:bg-white/10 hover:text-white">
                      All services
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Smoothly scrolls to a #hash target after navigation, allowing for the sticky header. */
function ScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */

function SiteHeader() {
  const { token, role } = useSession()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [mobileServices, setMobileServices] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const portalHref = dashboardUrl(token ? homeFor(role) : '/customer/login')

  // The bar is transparent at the very top of every page, then morphs into the
  // frosted pill on scroll. White text/logo is used only where the top section
  // is dark (the home hero); light-topped pages stay transparent with dark text.
  const atTop = !scrolled
  const onDark = pathname === '/' && atTop

  useEffect(() => {
    setScrolled(window.scrollY > 24)
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 px-3 pt-2 sm:px-4 sm:pt-2.5">
      <div
        className={cn(
          'mx-auto flex max-w-7xl items-center gap-4 rounded-2xl px-3 py-2.5 transition-[background-color,border-color,box-shadow] duration-500 sm:rounded-full sm:px-5',
          atTop
            ? 'border border-transparent bg-transparent shadow-none'
            : 'border border-line bg-white/95 shadow-[0_10px_30px_-18px_rgb(16_24_40/0.45)] backdrop-blur',
        )}
      >
        <Link to="/" className="shrink-0 transition-transform duration-300 hover:scale-[1.03]" aria-label="Al Ahmari Used Cars home">
          <img src={onDark ? '/images/logo_white.png' : '/images/logo.png'} alt="Al Ahmari Used Cars" className="h-10 w-auto object-contain transition-opacity duration-300 sm:h-12" />
        </Link>

        <nav className="ml-2 hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((n) =>
            n.label === 'Services' ? (
              <ServicesMenu key={n.label} onDark={onDark} />
            ) : n.to.includes('#') ? (
              <a
                key={n.label}
                href={n.to}
                className={cn('rounded-lg px-3 py-2 text-[14px] font-medium transition', onDark ? 'text-white/80 hover:bg-white/10 hover:text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900')}
              >
                {n.label}
              </a>
            ) : (
              <NavLink
                key={n.label}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative px-3 py-2 text-[14px] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-500 after:transition-transform after:duration-300 hover:after:scale-x-100',
                    onDark ? 'text-white/80 hover:text-white' : 'hover:text-slate-900',
                    isActive ? cn(onDark ? 'text-white' : 'text-brand-600', 'after:scale-x-100') : cn(onDark ? '' : 'text-slate-600', 'after:scale-x-0'),
                  )
                }
              >
                {n.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href="tel:+971567752214"
            className={cn(
              'hidden items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-medium ring-1 transition xl:inline-flex',
              onDark ? 'bg-white/10 text-white ring-white/20 hover:bg-white/20' : 'bg-slate-50 text-slate-700 ring-line',
            )}
          >
            <PhoneCall className={cn('size-3.5', onDark ? 'text-white' : 'text-brand-500')} /> +971 56 775 2214
          </a>
          <a
            href={portalHref}
            className={cn('hidden cursor-pointer rounded-lg px-3 py-2 text-[13.5px] font-semibold transition sm:inline-flex', onDark ? 'text-white hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100')}
          >
            {token ? 'Portal' : 'Login'}
          </a>
          <Link to="/contact" className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-brand-500 px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm shadow-brand-500/30 transition hover:-translate-y-0.5 hover:bg-brand-600 sm:inline-flex">
            Get a Quote <ArrowRight className="size-4" />
          </Link>
          <button onClick={() => setOpen(true)} className={cn('cursor-pointer rounded-lg p-2 transition lg:hidden', onDark ? 'text-white hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100')} aria-label="Open menu">
            <Menu className="size-6" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink-900/60 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-[82%] max-w-sm flex-col bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <img src="/images/logo.png" alt="Al Ahmari Used Cars" className="h-11 w-auto object-contain" />
              <button onClick={() => setOpen(false)} className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Close menu">
                <X className="size-5" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-1">
              {NAV.map((n) =>
                n.label === 'Services' ? (
                  <div key={n.label}>
                    <button
                      onClick={() => setMobileServices((v) => !v)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium text-slate-700 transition hover:bg-slate-100"
                      aria-expanded={mobileServices}
                    >
                      Services
                      <ChevronDown className={cn('size-4 text-slate-400 transition-transform duration-300', mobileServices && 'rotate-180')} />
                    </button>
                    {mobileServices && (
                      <div className="mt-1 ml-4 flex flex-col gap-0.5 border-l border-line pl-3">
                        <Link to="/services" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-[14px] font-semibold text-brand-600 transition hover:bg-brand-50">
                          All services
                        </Link>
                        {SERVICE_LINKS.map((s) => (
                          <Link key={s.slug} to={`/services/${s.slug}`} onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[14px] text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
                            <s.icon className="size-4 shrink-0 text-brand-500" strokeWidth={1.75} />
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : n.to.includes('#') ? (
                  <a key={n.label} href={n.to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-[15px] font-medium text-slate-700 transition hover:bg-slate-100">
                    {n.label}
                  </a>
                ) : (
                  <Link key={n.label} to={n.to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-[15px] font-medium text-slate-700 transition hover:bg-slate-100">
                    {n.label}
                  </Link>
                ),
              )}
            </nav>
            <div className="mt-auto space-y-2 pt-6">
              <a href={portalHref} onClick={() => setOpen(false)} className="block w-full rounded-xl border border-line px-4 py-3 text-center text-[14px] font-semibold text-slate-700 transition hover:bg-slate-50">
                {token ? 'My portal' : 'Login'}
              </a>
              <Link to="/contact" onClick={() => setOpen(false)} className="block w-full rounded-xl bg-brand-500 px-4 py-3 text-center text-[14px] font-semibold text-white transition hover:bg-brand-600">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */

/** Section heading with a two-tone title: text before `accent` is dark, `accent` is brand-red. */
export function SectionHead({ eyebrow, title, accent, lede, center, dark }: { eyebrow?: string; title: string; accent?: string; lede?: string; center?: boolean; dark?: boolean }) {
  return (
    <div className={cn('max-w-2xl', center && 'mx-auto text-center')}>
      {eyebrow && <p className="text-[12px] font-semibold tracking-[0.16em] text-brand-600 uppercase">{eyebrow}</p>}
      <h2 className={cn('mt-2.5 font-display text-[28px] leading-tight font-semibold sm:text-[36px]', dark ? 'text-white' : 'text-slate-900')}>
        {title} {accent && <span className="text-brand-500">{accent}</span>}
      </h2>
      {lede && <p className={cn('mt-3 text-[15.5px] leading-relaxed', dark ? 'text-white/70' : 'text-slate-500')}>{lede}</p>}
    </div>
  )
}

export function Breadcrumb({ page }: { page: string }) {
  return (
    <nav className="flex items-center gap-2 text-[13px] text-slate-400" aria-label="Breadcrumb">
      <Link to="/" className="transition hover:text-brand-600">
        Home
      </Link>
      <span>›</span>
      <span className="font-medium text-slate-600">{page}</span>
    </nav>
  )
}

/** A short coral rule + label — used site-wide in place of a tracked all-caps eyebrow. */
export function Kicker({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-[13px] font-semibold', dark ? 'text-brand-400' : 'text-brand-600')}>
      <span className="h-px w-7 bg-brand-500" />
      {children}
    </span>
  )
}

/** Section heading: Kicker + display title + optional lede. Title carries no single-word color trick. */
export function Heading({ kicker, title, lede, dark, className }: { kicker?: ReactNode; title: ReactNode; lede?: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={cn('max-w-2xl', className)}>
      {kicker && <Kicker dark={dark}>{kicker}</Kicker>}
      <h2 className={cn('mt-4 font-display text-[30px] leading-[1.08] font-semibold tracking-tight sm:text-[40px]', dark ? 'text-white' : 'text-slate-900')}>{title}</h2>
      {lede && <p className={cn('mt-4 text-[16px] leading-relaxed', dark ? 'text-white/70' : 'text-slate-500')}>{lede}</p>}
    </div>
  )
}

/** The consistent light header for inner pages (sits below the floating nav).
 *  Pass `image` to render a framed hero image on the right; otherwise it's a
 *  single-column header. `children` render under the title in both layouts. */
export function PageHero({ page, kicker, title, lede, image, imageAlt, children }: { page: string; kicker?: ReactNode; title: ReactNode; lede?: ReactNode; image?: string; imageAlt?: string; children?: ReactNode }) {
  if (image) {
    return (
      <section className="relative overflow-hidden border-b border-line bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="pointer-events-none absolute -top-28 right-[-6rem] size-[460px] rounded-full bg-brand-500/5 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb page={page} />
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div className="max-w-2xl">
              {kicker && <Kicker>{kicker}</Kicker>}
              <h1 className="mt-4 font-display text-[36px] leading-[1.05] font-bold tracking-[-0.02em] text-slate-900 sm:text-[50px]">{title}</h1>
              {lede && <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-slate-500">{lede}</p>}
              {children}
            </div>
            <Reveal dir="left" delay={120} className="relative lg:pl-4">
              <div className="pointer-events-none absolute -top-8 -right-8 size-56 rounded-full bg-brand-500/10 blur-3xl" aria-hidden />
              <div className="relative overflow-hidden rounded-3xl shadow-[0_40px_90px_-42px_rgb(16_24_40/0.45)]">
                <img src={image} alt={imageAlt ?? ''} className="aspect-[5/4] w-full object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/30 to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className="relative overflow-hidden border-b border-line bg-white pt-10 pb-14 sm:pt-14 sm:pb-16">
      <div className="pointer-events-none absolute -top-28 right-[-6rem] size-[460px] rounded-full bg-brand-500/5 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb page={page} />
        <div className="mt-6 max-w-3xl">
          {kicker && <Kicker>{kicker}</Kicker>}
          <h1 className="mt-4 font-display text-[40px] leading-[1.03] font-bold tracking-[-0.02em] text-slate-900 sm:text-[56px]">{title}</h1>
          {lede && <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-slate-500">{lede}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

/** A numbered horizontal rail for genuine 3-step sequences. */
export function StepRail({ steps }: { steps: { icon?: LucideIcon; title: string; body: string }[] }) {
  return (
    <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
      <div className="absolute top-6 right-[16.666%] left-[16.666%] hidden h-px bg-gradient-to-r from-brand-200 via-brand-300 to-brand-200 md:block" aria-hidden />
      {steps.map((s, i) => {
        const Icon = s.icon
        return (
          <li key={s.title} className="relative">
            <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-0">
              <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-500 font-display text-[18px] font-bold text-white shadow-lg shadow-brand-500/30">{i + 1}</span>
              {Icon && <Icon className="size-7 text-brand-500 md:mt-6" strokeWidth={1.75} />}
            </div>
            <h3 className="mt-5 font-display text-[20px] font-semibold text-slate-900">{s.title}</h3>
            <p className="mt-2 max-w-sm text-[14.5px] leading-relaxed text-slate-500">{s.body}</p>
          </li>
        )
      })}
    </ol>
  )
}

/** The warm "Ship your car today / Need more than one service" call-to-action band. */
export function QuoteBand({ title, body, primary = 'Get a Quote', secondary = 'Contact us' }: { title: string; body?: string; primary?: string; secondary?: string }) {
  return (
    <section className="bg-canvas px-4 py-16 sm:px-6 lg:px-8">
      <Reveal className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-500 px-6 py-12 text-center text-white shadow-[0_28px_70px_-32px_rgb(241_78_98/0.85)] sm:px-12 sm:py-14 lg:flex-row lg:text-left">
        <div className="pointer-events-none absolute -top-20 -right-10 size-72 animate-float rounded-full bg-white/10 blur-3xl" />
        <div className="relative flex-1">
          <h2 className="font-display text-[26px] leading-tight font-semibold sm:text-[32px]">{title}</h2>
          {body && <p className="mt-2.5 max-w-xl text-[15.5px] text-white/85">{body}</p>}
        </div>
        <div className="relative flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-brand-600 shadow-sm transition hover:bg-brand-50">
            {primary} <ArrowRight className="size-4" />
          </Link>
          <Link to="/contact" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur transition hover:bg-white/20">
            {secondary}
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

const SOCIALS = [
  { label: 'Facebook', href: 'https://facebook.com/share/DSUjC3Li14rak3xu' },
  { label: 'Instagram', href: 'https://instagram.com/alahmari_cars' },
  { label: 'TikTok', href: 'https://tiktok.com/@al.ahmari.cars' },
]

function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-white">
      <div className="pointer-events-none absolute -top-24 -right-20 size-72 rounded-full bg-brand-500/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.7fr_1.1fr_1fr_1fr] lg:gap-8 lg:px-8">
        {/* brand */}
        <div className="lg:pr-6">
          <img src="/images/logo_white.png" alt="Al Ahmari Used Cars" className="h-11 w-auto object-contain" />
          <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-white/55">
            Vehicle procurement, auction buying, shipping and port clearance — North America to the UAE, handled end to end.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-3.5 py-1.5 text-[12.5px] font-medium text-white/70 transition hover:border-brand-500 hover:bg-brand-500 hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* contact */}
        <div>
          <h3 className="text-[14px] font-semibold text-white">Get in touch</h3>
          <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/60">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" /> Sajaa Industrial Area, Sharjah, UAE
            </li>
            <li>
              <a href="tel:+971567752214" className="inline-flex items-center gap-2.5 transition hover:text-white">
                <PhoneCall className="size-4 text-brand-400" /> +971 56 775 2214
              </a>
            </li>
            <li>
              <a href="tel:+16474681071" className="inline-flex items-center gap-2.5 transition hover:text-white">
                <PhoneCall className="size-4 text-brand-400" /> +1 (647) 468 1071
              </a>
            </li>
            <li>
              <a href="mailto:info@hebautogroup.com" className="inline-flex items-center gap-2.5 transition hover:text-white">
                <Mail className="size-4 text-brand-400" /> info@hebautogroup.com
              </a>
            </li>
          </ul>
        </div>

        <FooterCol title="Links" links={[{ label: 'Home', to: '/' }, { label: 'About Us', to: '/about' }, { label: 'Services', to: '/services' }, { label: 'Locations', to: '/locations' }, { label: 'Get a Quote', to: '/contact' }]} />
        <FooterCol title="Support" links={[{ label: 'Contact Us', to: '/contact' }, { label: 'Client login', to: dashboardUrl('/customer/login'), external: true }, { label: 'Staff login', to: dashboardUrl('/auth/login'), external: true }]} />
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-[12.5px] text-white/45 sm:flex-row sm:px-6 lg:px-8">
          <p>© {year} Al Ahmari Used Cars LLC. All rights reserved.</p>
          <p>Sharjah, UAE · North York, Ontario</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: { label: string; to: string; external?: boolean }[] }) {
  return (
    <div>
      <h3 className="text-[14px] font-semibold text-white">{title}</h3>
      <ul className="mt-5 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            {l.external || l.to.includes('#') ? (
              <a href={l.to} className="text-[13.5px] text-white/60 transition hover:text-white">
                {l.label}
              </a>
            ) : (
              <Link to={l.to} className="text-[13.5px] text-white/60 transition hover:text-white">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Layout                                                             */
/* ------------------------------------------------------------------ */

export function SiteLayout({ children }: { children?: ReactNode }) {
  return (
    <div className="min-h-dvh bg-white">
      <ScrollToHash />
      <SiteHeader />
      <main>{children ?? <Outlet />}</main>
      <SiteFooter />
    </div>
  )
}

export default SiteLayout
