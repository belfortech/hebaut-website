import { ArrowRight, Car, CreditCard, Gavel, Navigation, Package, Ship, ShieldCheck, Truck, UsersRound, Warehouse, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal, Stagger, StaggerItem } from './motion'
import { SERVICE_PAGES } from './service-detail-page'
import { Heading, PageHero, QuoteBand } from './site-layout'

/* The display order + icon for each service. Titles, blurbs and images come
   from SERVICE_PAGES, so the index, the mega menu and the detail pages stay
   in sync from one source. */
const SERVICE_ORDER: { slug: string; icon: LucideIcon }[] = [
  { slug: 'car-sales', icon: Car },
  { slug: 'bid-buy', icon: Gavel },
  { slug: 'warehousing', icon: Warehouse },
  { slug: 'towing', icon: Truck },
  { slug: 'auto-parts-shipping', icon: Package },
  { slug: 'port-clearance', icon: Ship },
]

const STATS = [
  { value: '6', label: 'Services, one team' },
  { value: '5', label: 'Steps, auction to door' },
  { value: '2', label: 'Countries of origin' },
]

const REASONS: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: ShieldCheck, title: 'Fully insured', body: 'Every vehicle can be insured end to end, with no hidden charges.' },
  { icon: Navigation, title: 'Real-time tracking', body: 'Follow your shipment at every step, from the yard to the port.' },
  { icon: CreditCard, title: 'Transparent pricing', body: 'A full cost breakdown before you commit — one all-in number.' },
  { icon: UsersRound, title: 'Experts on hand', body: 'Specialists who guide you through every step of the process.' },
]

export function ServicesPage() {
  return (
    <>
      <PageHero
        page="Services"
        kicker="What we do"
        title="Everything between the lot and your door"
        lede="From the auction in the USA or Canada to your door in the Gulf — we buy, warehouse, tow, ship and clear. Six services, one team, one number to call."
        image="/images/track.jpg"
        imageAlt="A car carrier on the highway beside the Al Ahmari tracking dashboard"
      >
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
          {STATS.map((s, i) => (
            <div key={s.label} className={i > 0 ? 'relative pl-10 before:absolute before:top-1 before:bottom-1 before:left-0 before:w-px before:bg-line' : ''}>
              <p className="font-display text-[32px] leading-none font-bold tracking-tight tabular-nums text-slate-900">{s.value}</p>
              <p className="mt-2 text-[13px] text-slate-500">{s.label}</p>
            </div>
          ))}
          <div className="flex gap-3">
            <Link to="/contact" className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-[14.5px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600">
              Get a quote <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <a href="#list" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-[14.5px] font-semibold text-slate-700 transition hover:bg-slate-50">
              Explore services
            </a>
          </div>
        </div>
      </PageHero>

      {/* Service cards — each routes to its detail page */}
      <section id="list" className="scroll-mt-24 bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading kicker="Our services" title="Pick a service, or hand us the whole chain" lede="Every service is run by the same team — so nothing is handed off to a broker between the auction and your door." />
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_ORDER.map(({ slug, icon: Icon }) => {
              const data = SERVICE_PAGES[slug]
              return (
                <StaggerItem key={slug}>
                  <Link
                    to={`/services/${slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[var(--shadow-card)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img src={data.image} alt={data.title} className="size-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
                      <span className="absolute top-4 left-4 flex size-11 items-center justify-center rounded-2xl bg-white/90 text-brand-600 shadow-sm backdrop-blur">
                        <Icon className="size-[22px]" strokeWidth={1.75} />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-[19px] font-semibold text-slate-900">{data.title}</h3>
                      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-500">{data.lede}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-600">
                        Learn more <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* Why one team — dark band */}
      <section className="relative overflow-hidden bg-ink-900 py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -top-24 right-[-6rem] size-96 rounded-full bg-brand-500/15 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading dark kicker="Why one team" title="The whole chain, handled in-house" lede="One point of contact from the first bid to the final handover — no broker in the middle, no surprise charges." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((r, i) => {
              const Icon = r.icon
              return (
                <Reveal key={r.title} delay={i * 90} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-brand-500/40">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/30">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 font-display text-[16px] font-semibold text-white">{r.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{r.body}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <QuoteBand
        title="Need more than one service?"
        body="Most customers do. Tell us the car and where it’s going, and one team handles every step."
        primary="Get a quote"
        secondary="Contact us"
      />
    </>
  )
}

export default ServicesPage
