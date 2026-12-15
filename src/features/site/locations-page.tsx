import { ArrowRight, Mail, MapPin, PhoneCall, Ship, Warehouse, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Reveal } from './motion'
import { Breadcrumb, Heading, Kicker, QuoteBand, StepRail } from './site-layout'

/* ------------------------------------------------------------------ */
/*  Geography — equirectangular placement on /images/world-map.png     */
/*  x% = (lon+180)/360·100   y% = (90−lat)/180·100                     */
/* ------------------------------------------------------------------ */

type Geo = { x: number; y: number; label: string; country: string }

const DEST: Geo = { x: 65.4, y: 35.9, label: 'Sharjah', country: 'UAE' }
const ORIGINS: Geo[] = [
  { x: 16.0, y: 22.6, label: 'Vancouver', country: 'Canada' },
  { x: 27.9, y: 25.8, label: 'Toronto', country: 'Canada' },
  { x: 29.6, y: 24.7, label: 'Montréal', country: 'Canada' },
  { x: 32.3, y: 25.2, label: 'Halifax', country: 'Canada' },
  { x: 27.4, y: 34.1, label: 'Orlando', country: 'USA' },
]

function MapDot({ node, hub = false }: { node: Geo; hub?: boolean }) {
  return (
    <span className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${node.x}%`, top: `${node.y}%` }}>
      <span className="relative flex items-center justify-center">
        {hub && <span className="absolute size-6 animate-ping rounded-full bg-brand-400/50" />}
        <span className={cn('block rounded-full ring-2 ring-white/80', hub ? 'size-3 bg-brand-500' : 'size-2 bg-white')} />
      </span>
    </span>
  )
}

/** The network map: all origin hubs and the UAE destination, joined by dotted lanes. */
function NetworkMap() {
  return (
    <div className="relative aspect-[2/1] w-full">
      {/* continents only — transparent ocean, so the section background shows through */}
      <div className="absolute inset-0 bg-[url(/images/world-map-mono.png)] bg-[length:100%_100%] bg-center bg-no-repeat" />
      {/* dotted shipping lanes */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {ORIGINS.map((o) => (
          <line
            key={o.label}
            x1={o.x}
            y1={o.y}
            x2={DEST.x}
            y2={DEST.y}
            stroke="#f5566a"
            strokeWidth={1.25}
            strokeDasharray="2 2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity={0.8}
          />
        ))}
      </svg>
      {ORIGINS.map((o) => (
        <MapDot key={o.label} node={o} />
      ))}
      <MapDot node={DEST} hub />

      {/* legend chip */}
      <div className="absolute bottom-0 left-0 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[11px] font-medium text-white/80 backdrop-blur">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-white ring-1 ring-white/60" /> Origin hubs
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-brand-500 ring-1 ring-white/60" /> UAE destination
        </span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

interface Office {
  tag: string
  name: string
  address: string
  phones: { label: string; href: string }[]
  dark?: boolean
}

const OFFICES: Office[] = [
  {
    tag: 'Destination · UAE',
    name: 'Al Ahmari Used Cars Trading LLC',
    address: 'Sajaa Industrial Area, Sharjah, United Arab Emirates',
    phones: [{ label: '+971 56 775 2214', href: 'tel:+971567752214' }],
    dark: true,
  },
  {
    tag: 'Origin · Canada',
    name: 'Al Ahmari Used Cars — Canada',
    address: '1861 O’Connor Drive, North York, Ontario, Canada',
    phones: [
      { label: '+1 647 468 1071', href: 'tel:+16474681071' },
      { label: '+1 647 822 5013', href: 'tel:+16478225013' },
    ],
  },
]

const HUBS: { region: string; city: string; country: string }[] = [
  { region: 'Ontario', city: 'North York, Toronto', country: 'Canada' },
  { region: 'Quebec', city: 'Montréal', country: 'Canada' },
  { region: 'British Columbia', city: 'Vancouver', country: 'Canada' },
  { region: 'Nova Scotia', city: 'Halifax', country: 'Canada' },
  { region: 'Florida', city: 'Orlando', country: 'USA' },
  { region: 'Sharjah', city: 'Sajaa Industrial Area', country: 'UAE' },
]

const STATS: { value: string; label: string }[] = [
  { value: '6', label: 'Warehouse hubs' },
  { value: '2', label: 'Origin countries' },
  { value: '1', label: 'UAE destination' },
]

const FLOW: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Warehouse, title: 'Collect & consolidate', body: 'Vehicles are picked up from auctions and dealers across North America and moved to the nearest warehouse in our network.' },
  { icon: Ship, title: 'Load & sail', body: 'From the closest port we load container or RoRo and sail to the Gulf, on a schedule you follow in your portal.' },
  { icon: MapPin, title: 'Clear & deliver', body: 'Our UAE team clears customs in Sharjah and hands the car over — one network, origin to destination.' },
]

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export function LocationsPage() {
  return (
    <>
      {/* Hero — intro + a look at the UAE destination */}
      <section className="relative overflow-hidden border-b border-line bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="pointer-events-none absolute -top-28 right-[-6rem] size-[460px] rounded-full bg-brand-500/5 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb page="Locations" />
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div className="max-w-2xl">
              <Kicker>Where we operate</Kicker>
              <h1 className="mt-4 font-display text-[38px] leading-[1.04] font-bold tracking-[-0.02em] text-slate-900 sm:text-[52px]">A North American network, one UAE destination</h1>
              <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-slate-500">
                Warehouses across the USA and Canada feed our shipping lanes into the Gulf — so your vehicle is never far from one of our hubs.
              </p>
              <dl className="mt-9 grid max-w-md grid-cols-3 gap-6">
                {STATS.map((s, i) => (
                  <div key={s.label} className={cn('pl-6', i === 0 ? 'pl-0' : 'relative before:absolute before:top-1 before:bottom-1 before:left-0 before:w-px before:bg-line')}>
                    <dt className="font-display text-[32px] leading-none font-bold tabular-nums text-slate-900 sm:text-[40px]">{s.value}</dt>
                    <dd className="mt-2 text-[13px] leading-snug text-slate-500">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <Reveal dir="left" delay={120} className="relative lg:pl-4">
              <div className="pointer-events-none absolute -top-8 -right-8 size-56 rounded-full bg-brand-500/10 blur-3xl" aria-hidden />
              <div className="relative overflow-hidden rounded-3xl shadow-[0_40px_90px_-42px_rgb(16_24_40/0.45)]">
                <img src="/images/hero-dubai.webp" alt="Sharjah, UAE — the destination for every shipment" className="aspect-[5/4] w-full object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/45 to-transparent" />
                <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 text-slate-900 shadow-[var(--shadow-pop)] backdrop-blur">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <MapPin className="size-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-[13px] leading-none font-semibold">Sharjah, UAE</p>
                    <p className="mt-1 text-[11.5px] text-slate-400">Final destination</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Network map — the showpiece */}
      <section className="relative overflow-hidden bg-ink-900 py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -top-24 right-[-6rem] size-96 rounded-full bg-brand-500/15 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading dark kicker="The network" title="Hubs on both sides of the route" lede="Warehouses close to the auctions keep collection fast and the shipping lanes into Sharjah short." />
          <Reveal className="mt-10">
            <NetworkMap />
          </Reveal>

          {/* city chips */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {ORIGINS.map((o) => (
              <span key={o.label} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-white/80">
                <span className="size-1.5 rounded-full bg-white/70" /> {o.label}
                <span className="text-white/40">{o.country}</span>
              </span>
            ))}
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-sm shadow-brand-500/30">
              <MapPin className="size-3.5" /> {DEST.label}, {DEST.country}
            </span>
          </div>
        </div>
      </section>

      {/* Head offices */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading kicker="Head offices" title="Two ends of one route" lede="Talk to the team in the region closest to you." />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {OFFICES.map((o, i) => (
              <Reveal
                key={o.name}
                delay={i * 110}
                className={cn('relative overflow-hidden rounded-3xl p-8 sm:p-9', o.dark ? 'bg-ink-900 text-white' : 'border border-line bg-white')}
              >
                {o.dark && <div className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-brand-500/20 blur-3xl" />}
                <div className="relative">
                  <span className={cn('inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-semibold', o.dark ? 'bg-white/10 text-white/80 ring-1 ring-inset ring-white/15' : 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100')}>
                    <MapPin className="size-3.5 text-brand-400" /> {o.tag}
                  </span>
                  <h3 className={cn('mt-5 font-display text-[22px] font-semibold', o.dark ? 'text-white' : 'text-slate-900')}>{o.name}</h3>
                  <p className={cn('mt-2 flex items-start gap-2 text-[14.5px] leading-relaxed', o.dark ? 'text-white/65' : 'text-slate-500')}>
                    <MapPin className="mt-0.5 size-4 shrink-0 text-brand-500" /> {o.address}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {o.phones.map((p) => (
                      <a
                        key={p.href}
                        href={p.href}
                        className={cn(
                          'inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold transition',
                          o.dark ? 'bg-white/10 text-white ring-1 ring-inset ring-white/15 hover:bg-white/20' : 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100 hover:bg-brand-100',
                        )}
                      >
                        <PhoneCall className="size-3.5" /> {p.label}
                      </a>
                    ))}
                  </div>
                  <Link to="/contact" className={cn('mt-6 inline-flex cursor-pointer items-center gap-2 text-[14px] font-semibold transition', o.dark ? 'text-white hover:text-brand-300' : 'text-brand-600 hover:text-brand-700')}>
                    Get directions &amp; a quote <ArrowRight className="size-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Warehouse hubs */}
      <section className="bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading kicker="The hubs" title="Where your vehicle waits and loads" lede="Every hub is picked for fast collection and a short run to the nearest port." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HUBS.map((h) => (
              <div key={`${h.region}-${h.city}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[var(--shadow-card)]">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100 transition group-hover:bg-brand-500 group-hover:text-white">
                  <MapPin className="size-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-[16px] font-semibold text-slate-900">{h.region}</h3>
                  <p className="text-[12.5px] text-slate-500">{h.city}</p>
                </div>
                <span className="rounded-full bg-canvas px-2.5 py-1 text-[11px] font-semibold text-slate-500 ring-1 ring-inset ring-line">{h.country}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the network flows — a real sequence */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading kicker="One connected network" title="How your car moves through it" />
          <div className="mt-14">
            <StepRail steps={FLOW} />
          </div>
          <a href="mailto:info@hebautogroup.com" className="mt-10 inline-flex cursor-pointer items-center gap-2 text-[14.5px] font-semibold text-brand-600 transition hover:text-brand-700">
            <Mail className="size-4" /> info@hebautogroup.com
          </a>
        </div>
      </section>

      <QuoteBand
        title="Not sure which hub is nearest?"
        body="Tell us where the car is and where it’s going — we’ll route it through the closest warehouse and the shortest lane."
        primary="Get a quote"
        secondary="Contact us"
      />
    </>
  )
}

export default LocationsPage
