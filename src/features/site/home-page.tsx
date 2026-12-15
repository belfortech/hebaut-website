import {
  ArrowRight,
  Boxes,
  Building2,
  Car,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Gauge,
  LayoutDashboard,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Ship,
  Truck,
  type LucideIcon,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { dashboardUrl, homeFor } from '@/lib/nav'
import { ApiError, http } from '@/lib/http'
import { cn } from '@/lib/utils'
import { useSession } from '@/stores/session'
import { Reveal, Stagger, StaggerItem } from './motion'
import { Heading, Kicker } from './site-layout'

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/** The hero narrates one journey: auction → ocean → UAE. Each stage drives
 *  the background image, the active waypoint on the lane, and its caption. */
const STAGES: { key: string; icon: LucideIcon; title: string; body: string; place: string; label: string; sub: string; image: string }[] = [
  {
    key: 'uae',
    icon: MapPin,
    title: 'UAE’s leading car shipping provider.',
    body: 'Al Ahmari Used Cars brings vehicles from North American auctions to the UAE — sourced, shipped, cleared and delivered by one trusted team.',
    place: 'United Arab Emirates',
    label: 'Your destination',
    sub: 'Sharjah · Dubai · Abu Dhabi',
    image: '/images/hero-dubai.webp',
  },
  {
    key: 'auction',
    icon: Car,
    title: 'From the auction floor to your driveway.',
    body: 'We bid, buy, tow and ship from Copart, IAAI and Manheim — you simply collect the keys.',
    place: 'North America',
    label: 'Auction secured',
    sub: 'Copart · IAAI · Manheim',
    image: '/images/hero-auction.jpg',
  },
  {
    key: 'ocean',
    icon: Ship,
    title: 'Every mile tracked, from port to port.',
    body: 'Container or RoRo, fully insured and followed live from your portal — from the lot to your door.',
    place: 'Shipping',
    label: 'In transit',
    sub: 'Container & RoRo, fully insured',
    image: '/images/hero-carrier.webp',
  },
]

const STATS = [
  { value: '7', suffix: ' yrs', label: 'Moving cars across borders' },
  { value: '3,000', suffix: '+', label: 'Vehicles delivered' },
  { value: '11', suffix: '', label: 'Warehouses, coast to coast' },
]

const LOGOS = [
  { src: '/images/partners/copart.webp', alt: 'Copart' },
  { src: '/images/partners/iaa.webp', alt: 'IAA' },
  { src: '/images/partners/maersk.webp', alt: 'Maersk' },
  { src: '/images/partners/msc.svg', alt: 'MSC — Mediterranean Shipping Company' },
  { src: '/images/partners/stark.webp', alt: 'Stark Auto Sales' },
]
// Repeated so one half of the track outruns any viewport; rendered twice and
// translated -50% for a seamless, gapless loop.
const PARTNER_STRIP = [...LOGOS, ...LOGOS, ...LOGOS]

const STEPS: { title: string; body: string; image: string }[] = [
  { title: 'Register', body: 'Customers start by registering for access to our services and tracking portal.', image: '/images/register.jpg' },
  { title: 'Bid & buy a car', body: 'Customers bid on their chosen cars through Al Ahmari, across our various auction partners.', image: '/images/hero-auction.jpg' },
  { title: 'Track your shipment', body: 'Customers monitor their shipment’s progress through Al Ahmari’s live tracking system.', image: '/images/track.jpg' },
  { title: 'Receive your car', body: 'Customers receive their purchased car, completing the Al Ahmari process.', image: '/images/hero-carrier.webp' },
]

const WHATWEDO: { title: string; slug: string; image: string; body: string }[] = [
  { title: 'Car Sales', slug: 'car-sales', image: '/images/dealer.jpg', body: 'Al Ahmari facilitates car sales, offering a wide selection of vehicles from North America with seamless purchasing and shipping.' },
  { title: 'Bid & Buy', slug: 'bid-buy', image: '/images/hero-auction.jpg', body: 'Car Bid & Buy by Al Ahmari streamlines acquisition from Canada and the USA to the UAE — bidding, purchasing and shipping, handled.' },
  { title: 'Warehousing', slug: 'warehousing', image: '/images/hero-warehouse.webp', body: 'Secure vehicle storage, inventory management and logistics coordination — ensuring efficient and timely deliveries to customers.' },
  { title: 'Towing', slug: 'towing', image: '/images/hero-carrier.webp', body: 'Reliable towing that safely moves vehicles from purchase locations to our warehouses or shipping points.' },
  { title: 'Auto Parts Shipping', slug: 'auto-parts-shipping', image: '/images/car-is-shown.jpg', body: 'International auto-parts shipping — secure, timely transport from Canada and the USA to the UAE.' },
  { title: 'Port Clearance', slug: 'port-clearance', image: '/images/hero-dubai.webp', body: 'We handle port clearance end to end, managing customs documentation and procedures for smooth delivery in the UAE.' },
]

const REASONS: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Boxes, title: 'One team, every step', body: 'Bidding, buying, towing, shipping and clearance all live under one roof — nobody gets handed off.' },
  { icon: Gauge, title: 'Tracked the whole way', body: 'Follow each vehicle live through your portal, from the auction lot to your door.' },
  { icon: ShieldCheck, title: 'No hidden fees', body: 'One all-in quote. What we tell you at the start is what you pay at the end.' },
]

const ORIGIN = ['North York, Toronto', 'Montréal, Quebec', 'Vancouver, BC', 'Halifax, Nova Scotia', 'Orlando, Florida']

const FAQS = [
  { q: 'How far ahead should I book?', a: 'As early as you can — booking ahead lets us secure the best sailing schedule and rate. We can also work with shorter timelines where space allows.' },
  { q: 'Can I track my vehicle during transit?', a: 'Yes. Your portal shows the live stage of every car — towing, warehouse, shipping, port clearance and delivery — with dates and photos.' },
  { q: 'Do you ship non-running or salvage cars?', a: 'Regularly. Just tell us the condition up front so we plan the right handling and loading method.' },
  { q: 'Is my car insured in transit?', a: 'Every shipment can be insured end to end. In the rare event of damage, contact us and we guide you through the claim.' },
  { q: 'Do I need to be there for pickup or delivery?', a: 'Not necessarily. We can collect from the auction and deliver to your yard — just authorise the handover in advance.' },
  { q: 'How do payments work?', a: 'We accept bank transfer and the common methods used for international vehicle shipping. Full details come with your quote.' },
]

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = STAGES.length
  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count])

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % count), 5200)
    return () => window.clearInterval(id)
  }, [paused, count])

  return (
    <section
      className="relative -mt-[88px] flex min-h-[92vh] flex-col overflow-hidden bg-ink-900 pt-[88px] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="How Al Ahmari Used Cars moves your vehicle"
    >
      {/* Crossfading stage photography with a slow Ken Burns drift */}
      <div className="absolute inset-0" aria-hidden>
        {STAGES.map((s, i) => (
          <div key={s.key} className={cn('absolute inset-0 transition-opacity duration-[1400ms] ease-out', i === active ? 'opacity-100' : 'opacity-0')}>
            <img src={s.image} alt="" className={cn('size-full object-cover brightness-115', i === active && !paused && 'animate-kenburns')} />
          </div>
        ))}
      </div>
      {/* Legibility: darker at the left where the type sits, and along the bottom lane */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/85 via-ink-900/45 to-ink-900/5" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink-900/90 to-transparent" />
      <div className="pointer-events-none absolute -top-24 right-[-6rem] size-[560px] animate-float rounded-full bg-brand-500/20 blur-3xl" />

      {/* Headline block */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Kicker dark>North America → UAE · every mile tracked</Kicker>
          <div key={STAGES[active].key}>
            <h1 className="hero-enter mt-6 font-display text-[36px] leading-[1.04] font-bold tracking-[-0.02em] text-white sm:text-[56px]" style={{ '--d': '40ms' } as CSSProperties}>
              {STAGES[active].title}
            </h1>
            <p className="hero-enter mt-6 max-w-xl text-[15.5px] leading-relaxed text-white/80 sm:text-[17px]" style={{ '--d': '130ms' } as CSSProperties}>
              {STAGES[active].body}
            </p>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-500 px-7 py-4 text-[15px] font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5 hover:bg-brand-600"
            >
              Get a quote
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <Link to="/services" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-[15px] font-semibold text-white backdrop-blur transition hover:bg-white/15">
              See how it works
            </Link>
          </div>
        </div>
      </div>

      {/* The lane: the live journey that doubles as the slide control */}
      <div className="relative bg-brand-500">
        <div className="relative mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-[13px] font-medium text-white/70">The crossing</p>
            <p className="text-right text-[13px] text-white/70">
              <span className="font-semibold text-white">{STAGES[active].label}</span> · {STAGES[active].sub}
            </p>
          </div>

          <div className="relative mt-5">
            {/* track + progress */}
            <div className="absolute inset-x-0 top-[15px] h-px bg-white/30" />
            <div className="absolute left-0 top-[15px] h-px bg-white transition-all duration-700 ease-out" style={{ width: `${(active / (count - 1)) * 100}%` }} />
            <div className="relative grid grid-cols-3">
              {STAGES.map((s, i) => {
                const done = i < active
                const now = i === active
                const align = i === 0 ? 'items-start text-left' : i === count - 1 ? 'items-end text-right' : 'items-center text-center'
                return (
                  <button key={s.key} onClick={() => go(i)} className={cn('group flex cursor-pointer flex-col gap-3', align)} aria-label={`${s.place} — ${s.label}`} aria-current={now}>
                    <span
                      className={cn(
                        'flex size-8 items-center justify-center rounded-full border transition duration-300',
                        now ? 'border-white bg-white text-brand-600 shadow-lg shadow-brand-900/30' : done ? 'border-white bg-white text-brand-600' : 'border-white/50 bg-transparent text-white/70 group-hover:border-white',
                      )}
                    >
                      <s.icon className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className={cn('block text-[13.5px] font-semibold transition-colors', now ? 'text-white' : 'text-white/75')}>{s.place}</span>
                      <span className={cn('mt-0.5 block text-[12px] transition-colors', now ? 'text-white/90' : 'text-white/55')}>{s.label}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Partners strip                                                     */
/* ------------------------------------------------------------------ */

function Partners() {
  return (
    <section className="border-b border-line bg-white py-7" aria-label="Auction and shipping partners">
      <div className="group mx-auto max-w-7xl overflow-hidden">
        <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          {[...PARTNER_STRIP, ...PARTNER_STRIP].map((l, i) => (
            <span key={`${l.alt}-${i}`} className="mr-16 flex h-16 shrink-0 items-center">
              <img src={l.src} alt={l.alt} className="h-10 w-auto object-contain sm:h-14" loading="lazy" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  How a crossing works (a real sequence → numbered)                  */
/* ------------------------------------------------------------------ */

function HowWeWork() {
  return (
    <section id="how" className="scroll-mt-24 bg-white pt-8 pb-12 sm:pt-10 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Heading kicker="Steps of cooperation" title="How we work" lede="Four simple steps — from signing up to the keys in your hand." />
        <div className="relative mt-14">
          {/* dotted progress rail joining Register → Receive your car */}
          <div className="pointer-events-none absolute top-5 right-[12.5%] left-[12.5%] hidden border-t-2 border-dashed border-brand-300 lg:block" aria-hidden />
          <Stagger className="relative grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <StaggerItem key={s.title} className="relative">
                <span className="relative z-10 mx-auto flex size-10 items-center justify-center rounded-full border-4 border-white bg-brand-500 font-display text-[15px] font-bold text-white shadow-md">
                  {i + 1}
                </span>
                <div className="group mt-4 overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-pop)]">
                  <div className="h-40 overflow-hidden">
                    <img src={s.image} alt={s.title} className="size-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-[17px] font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-500">{s.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Services — editorial index, not a card grid                        */
/* ------------------------------------------------------------------ */

function Services() {
  const track = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const nudge = (dir: number) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  // Continuous, seamless auto-scroll. Pauses on hover and while a button scrolls.
  useEffect(() => {
    const el = track.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const step = () => {
      if (!paused) {
        el.scrollLeft += 0.6
        const half = el.scrollWidth / 2
        if (el.scrollLeft >= half) el.scrollLeft -= half
      }
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [paused])
  return (
    <section
      id="services"
      className="scroll-mt-24 overflow-hidden bg-[#1f2d47] pt-10 pb-8 text-white sm:pt-12 sm:pb-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div className="max-w-xl">
            <Kicker dark>Our services</Kicker>
            <h2 className="mt-4 font-display text-[30px] leading-[1.08] font-semibold tracking-tight text-white sm:text-[40px]">
              What <span className="text-brand-500">we do</span>
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/70">One service or the whole chain — auction to your door in the UAE.</p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button onClick={() => nudge(-1)} aria-label="Previous services" className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/15">
              <ChevronLeft className="size-5" />
            </button>
            <button onClick={() => nudge(1)} aria-label="More services" className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/15">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <div ref={track} className="mt-10 flex overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[...WHATWEDO, ...WHATWEDO].map((s, i) => (
          <Link key={`${s.slug}-${i}`} to={`/services/${s.slug}`} aria-hidden={i >= WHATWEDO.length} className="group/card mr-5 block w-[280px] shrink-0 sm:w-[320px]">
            <div className="overflow-hidden rounded-2xl">
              <img src={s.image} alt={s.title} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover/card:scale-105" loading="lazy" />
            </div>
            <h3 className="mt-5 font-display text-[18px] font-semibold text-brand-500">
              {s.title} <span className="inline-block font-bold text-brand-400/80 transition-transform duration-300 group-hover/card:translate-x-0.5">›››</span>
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/75">{s.body}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Proof — reasons + stats as rules, with a rotating network globe     */
/* ------------------------------------------------------------------ */

/** Marker positions on the 2:1 equirectangular tile, from real lon/lat:
 *  x% = (lon + 180) / 360 · 100,  y% = (90 − lat) / 180 · 100. */
type GeoNode = { x: number; y: number; label: string }
const GLOBE_HUB: GeoNode = { x: 65.4, y: 35.9, label: 'Sharjah · UAE' } // 25.35°N, 55.42°E
const GLOBE_ORIGINS: GeoNode[] = [
  { x: 16.6, y: 22.9, label: 'Vancouver' }, // 49.28°N, 123.12°W
  { x: 27.9, y: 25.8, label: 'Toronto' }, // 43.65°N, 79.38°W
  { x: 27.4, y: 34.1, label: 'Orlando' }, // 28.54°N, 81.38°W
]

function GlobeDot({ node, hub }: { node: GeoNode; hub?: boolean }) {
  return (
    <span className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${node.x}%`, top: `${node.y}%` }}>
      <span className="relative flex items-center justify-center">
        {hub && <span className="absolute size-5 animate-ping rounded-full bg-brand-400/60" />}
        <span className={cn('block rounded-full bg-brand-500 ring-2 ring-white/80', hub ? 'size-2.5' : 'size-2')} />
      </span>
      <span className={cn('absolute top-1/2 left-[150%] -translate-y-1/2 whitespace-nowrap text-[9px] font-semibold tracking-tight [text-shadow:0_1px_3px_rgba(0,0,0,0.75)]', hub ? 'text-white' : 'text-white/90')}>
        {node.label}
      </span>
    </span>
  )
}

/** One equirectangular copy of the map with its markers + dotted lanes; rendered twice for a seamless loop. */
function GlobeTile() {
  return (
    <div className="relative aspect-[2/1] h-full shrink-0">
      <div className="absolute inset-0 bg-[url(/images/world-map.png)] bg-[length:100%_100%] opacity-95" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {GLOBE_ORIGINS.map((o) => (
          <line
            key={o.label}
            x1={o.x}
            y1={o.y}
            x2={GLOBE_HUB.x}
            y2={GLOBE_HUB.y}
            stroke="#f5566a"
            strokeWidth={1.25}
            strokeDasharray="2 2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity={0.85}
          />
        ))}
      </svg>
      {GLOBE_ORIGINS.map((o) => (
        <GlobeDot key={o.label} node={o} />
      ))}
      <GlobeDot node={GLOBE_HUB} hub />
    </div>
  )
}

function Proof() {
  return (
    <section id="why" className="scroll-mt-24 bg-white pt-6 pb-14 sm:pt-8 sm:pb-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <Reveal dir="right" className="flex flex-col items-center gap-9">
          <div className="relative mx-auto aspect-square w-full max-w-[400px]">
            {/* orbit ring */}
            <div className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-brand-200" />
            {/* globe */}
            <div className="absolute inset-[7%] overflow-hidden rounded-full bg-[radial-gradient(circle_at_32%_27%,#1d3156,#0b1324_72%)] shadow-[0_32px_70px_-24px_rgba(241,78,98,0.5),inset_0_0_1px_1px_rgba(255,255,255,0.12)]">
              <div className="absolute inset-0 flex w-max animate-[marquee_60s_linear_infinite]">
                <GlobeTile />
                <GlobeTile />
              </div>
              {/* specular highlight */}
              <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_26%,rgba(255,255,255,0.22),transparent_46%)]" />
              {/* limb shade */}
              <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_50px_14px_rgba(5,10,22,0.6)]" />
            </div>
          </div>

          {/* location network below the map */}
          <div className="w-full max-w-[460px]">
            <div className="mb-3 flex items-center justify-center gap-2 text-[12px] font-semibold text-slate-500">
              <Truck className="size-3.5 text-brand-500" /> Pickup hubs across the USA and Canada
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {ORIGIN.map((c) => (
                <span key={c} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[12.5px] font-medium text-slate-600">
                  <span className="size-1.5 rounded-full bg-brand-500" /> {c}
                </span>
              ))}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-3 py-1.5 text-[12.5px] font-semibold text-white">
                <MapPin className="size-3.5" /> Sharjah, UAE
              </span>
            </div>
          </div>
        </Reveal>

        <div>
          <Heading
            kicker="Why owners and dealers trust us"
            title="The kind of shipping you don't have to chase"
            lede="The parts people dread — bidding, towing, shipping, customs — handled by one team you can actually reach."
          />

          <Stagger className="mt-8 divide-y divide-line border-y border-line">
            {REASONS.map((r) => (
              <StaggerItem key={r.title} className="group flex items-start gap-4 py-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500">
                  <r.icon className="size-[18px]" strokeWidth={1.75} />
                </span>
                <div className="pt-0.5">
                  <h3 className="text-[15.5px] font-semibold text-slate-900">{r.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-slate-500">{r.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <dl className="mt-9 grid grid-cols-3 gap-6">
            {STATS.map((s, i) => (
              <div key={s.label} className="relative pl-6 first:pl-0">
                {i > 0 && <span aria-hidden className="absolute top-1 bottom-1 left-0 w-px bg-line" />}
                <dt className="font-display text-[32px] font-bold tracking-tight text-slate-900 tabular-nums sm:text-[40px]">
                  {s.value}
                  <span className="text-brand-500">{s.suffix}</span>
                </dt>
                <dd className="mt-1.5 text-[13px] leading-snug text-slate-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Portal — the tracking product                                      */
/* ------------------------------------------------------------------ */

function Portal() {
  const { token, role } = useSession()
  const items: { icon: LucideIcon; title: string; body: string }[] = [
    { icon: LayoutDashboard, title: 'Live shipment stage', body: 'See exactly where every car is — auction to arrival — in a glance.' },
    { icon: CreditCard, title: 'Invoices & documents', body: 'Invoices, photos and clearance paperwork, all in one account.' },
    { icon: Boxes, title: 'One car or ten', body: 'Track a single vehicle or a whole fleet from the same place.' },
  ]
  return (
    <section className="bg-ink-900 py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div>
          <Heading dark kicker="Your client portal" title="Watch the whole crossing, live" lede="Real-time tracking and support, wherever you are in the world." />
          <Stagger className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {items.map((it) => (
              <StaggerItem key={it.title} className="group flex items-start gap-4 py-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-400 ring-1 ring-inset ring-white/15 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500">
                  <it.icon className="size-[18px]" strokeWidth={1.75} />
                </span>
                <div className="pt-0.5">
                  <h3 className="text-[15.5px] font-semibold text-white">{it.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-white/65">{it.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <button
            onClick={() => { window.location.href = dashboardUrl(token ? homeFor(role) : '/customer/login') }}
            className="group mt-9 inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-500 px-7 py-4 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600"
          >
            {token ? 'Open my portal' : 'Open the portal'}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        <Reveal dir="left" delay={120} className="relative">
          <div className="pointer-events-none absolute -top-10 -right-10 size-64 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
            {/* browser chrome */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
              <div className="mx-auto flex items-center gap-2 rounded-md bg-white/10 px-3 py-1 text-[11px] font-medium text-white/55">
                <ShieldCheck className="size-3 text-brand-400" /> Al Ahmari · Client Portal
              </div>
            </div>
            <img
              src="/images/portal.webp"
              alt="The Al Ahmari client portal showing live shipment status for every vehicle"
              className="block w-full"
              loading="lazy"
            />
          </div>

          {/* floating status chip */}
          <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-slate-900 shadow-[var(--shadow-pop)] sm:left-10">
            <span className="flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Ship className="size-5" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-[13px] font-semibold leading-none">2 cars on the water</p>
              <p className="mt-1 text-[11.5px] text-slate-400">Updated moments ago</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading kicker="Good to know" title="Questions, answered" lede="The things owners and dealers ask us most, before their first shipment." />
          <div className="mt-7 rounded-2xl border border-line bg-canvas p-6">
            <span className="flex size-11 items-center justify-center rounded-full bg-brand-500 text-white">
              <PhoneCall className="size-5" strokeWidth={1.75} />
            </span>
            <p className="mt-4 text-[15.5px] font-semibold text-slate-900">Still not sure?</p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-500">Talk to the team about shipping, clearance or buying — we answer within a business day.</p>
            <Link to="/contact" className="group mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-brand-600">
              Contact us <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {FAQS.map((f, i) => {
            const active = open === i
            return (
              <li key={f.q}>
                <button onClick={() => setOpen(active ? -1 : i)} className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left" aria-expanded={active}>
                  <span className={cn('text-[16px] font-medium transition-colors', active ? 'text-brand-600' : 'text-slate-900 group-hover:text-brand-600')}>{f.q}</span>
                  <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300', active ? 'border-brand-500 bg-brand-500 text-white' : 'border-line text-slate-400 group-hover:border-brand-300')}>
                    <ChevronDown className={cn('size-4 transition-transform duration-300', active && 'rotate-180')} />
                  </span>
                </button>
                <div className={cn('grid overflow-hidden transition-all duration-300 ease-out', active ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                  <p className="overflow-hidden pr-10 text-[14.5px] leading-relaxed text-slate-500">{f.a}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Contact close                                                      */
/* ------------------------------------------------------------------ */

const FIELD =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-[14px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100'

/** Styled native select with a placeholder option and a custom chevron. */
function SelectField({ name, label, required, children }: { name: string; label: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="relative">
      <select name={name} required={required} defaultValue="" aria-label={label} className={cn(FIELD, 'cursor-pointer appearance-none pr-10 required:invalid:text-slate-400')}>
        <option value="" disabled>
          {label}
          {required ? ' *' : ''}
        </option>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-slate-400" />
    </div>
  )
}

function Contact() {
  const [sending, setSending] = useState(false)
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const payload = Object.fromEntries(new FormData(form).entries())
    setSending(true)
    try {
      const { data } = await http.post<{ message?: string }>('contact', payload)
      form.reset()
      toast.success(data?.message || 'Thanks — our team will get back to you within one business day.')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Sorry, we couldn’t send that. Please try again or email info@hebautogroup.com.')
    } finally {
      setSending(false)
    }
  }
  return (
    <section id="contact" className="scroll-mt-24 bg-canvas py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <Heading
            kicker="Start a shipment"
            title="Ship from anywhere in the world to the UAE"
            lede="Tell us the vehicle and where it's headed — we reply with a clear, all-in quote and a realistic timeline, usually within a business day."
          />
          <div className="mt-8 space-y-3">
            <Row icon={Mail} label="Email" value="info@hebautogroup.com" href="mailto:info@hebautogroup.com" />
            <Row icon={PhoneCall} label="UAE" value="+971 56 775 2214" href="tel:+971567752214" />
            <Row icon={PhoneCall} label="Canada" value="+1 647 468 1071 · +1 647 822 5013" href="tel:+16474681071" />
            <Row icon={Building2} label="Offices" value="Sharjah, UAE · North York, Ontario" />
          </div>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required name="name" placeholder="Full name" className={FIELD} aria-label="Full name" />
            <input required type="email" name="email" placeholder="Email" className={FIELD} aria-label="Email" />
            <input name="phone" placeholder="Phone" className={FIELD} aria-label="Phone" />
            <SelectField name="entity" label="Company or individual">
              <option>Individual</option>
              <option>Company</option>
            </SelectField>
            <input name="country" placeholder="Country of origin" className={FIELD} aria-label="Country of origin" />
            <SelectField name="goods" label="Type of goods" required>
              <option>Auction cars</option>
              <option>Used cars</option>
              <option>Auto parts</option>
              <option>Other</option>
            </SelectField>
          </div>

          <div className="mt-4">
            <SelectField name="volume" label="Vehicles per month">
              <option>Up to 10</option>
              <option>10–30</option>
              <option>30–50</option>
              <option>50+</option>
            </SelectField>
            <p className="mt-2 text-[12px] leading-relaxed text-slate-400">Select only if you're a business looking to import or export vehicles.</p>
          </div>

          <textarea required name="message" rows={4} placeholder="Write your message here…" className={cn(FIELD, 'mt-4 resize-none')} aria-label="Message" />
          <button
            type="submit"
            disabled={sending}
            className="group mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
          >
            {sending ? 'Sending…' : 'Send request'}
            {!sending && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />}
          </button>
        </form>
      </div>
    </section>
  )
}

function Row({ icon: Icon, label, value, href }: { icon: LucideIcon; label: string; value: string; href?: string }) {
  const body = (
    <div className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 transition hover:border-brand-200">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <p className="text-[11.5px] font-medium tracking-wide text-slate-400 uppercase">{label}</p>
        <p className="truncate text-[14.5px] font-medium text-slate-800">{value}</p>
      </div>
    </div>
  )
  return href ? (
    <a href={href} className="block">
      {body}
    </a>
  ) : (
    body
  )
}

/* ------------------------------------------------------------------ */

export function HomePage() {
  return (
    <>
      <Hero />
      <Partners />
      <HowWeWork />
      <Services />
      <Proof />
      <Portal />
      <Faq />
      <Contact />
    </>
  )
}

export default HomePage
