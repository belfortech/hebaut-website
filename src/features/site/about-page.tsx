import { Award, ChevronDown, Compass, Gavel, Handshake, KeyRound, Lightbulb, Mail, MapPin, Navigation, PhoneCall, Rocket, ShieldCheck, Sparkles, Target, UserPlus, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { Reveal, Stagger, StaggerItem } from './motion'
import { Breadcrumb, Heading, Kicker, QuoteBand } from './site-layout'

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const OVERVIEW: string[] = [
  'Al Ahmari Used Cars Trading LLC is a premier provider of automotive procurement and shipping services, facilitating seamless transactions between Canada, the USA and the UAE. Our commitment to professionalism and customer satisfaction ensures a superior experience for every client.',
  'Customers begin by registering on our platform, where they browse a wide selection of vehicles and auto parts from reputable dealerships and private sellers across North America. Brand-new models, pre-owned classics or specific parts — our inventory caters to varying preferences and budgets.',
  'Bid on your chosen vehicles through a transparent, competitive process, or buy direct. From there our team manages every aspect of shipping — documentation, customs clearance and logistics — for a smooth transition to the UAE and timely, secure delivery to your door.',
]

const OVERVIEW_HIGHLIGHTS: string[] = [
  'A diverse inventory from reputable dealerships and private sellers',
  'Transparent, competitive bidding at fair market rates',
  'Documentation, customs clearance and logistics, handled in-house',
]

const PILLARS: { icon: LucideIcon; label: string; title: string; body: string }[] = [
  {
    icon: Compass,
    label: 'Our vision',
    title: 'The standard for the whole journey',
    body: 'To be the leading global provider of automotive procurement and shipping services — setting the standard for excellence, innovation and customer trust.',
  },
  {
    icon: Target,
    label: 'Our mission',
    title: 'Exceptional service, every transaction',
    body: 'To provide exceptional automotive procurement, auto parts and shipping services between Canada, the USA and the UAE — with professionalism, transparency and customer satisfaction in every transaction.',
  },
]

const VALUES: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Handshake, title: 'Customer satisfaction', body: 'We put customers first, going the extra mile so every transaction is smooth and every expectation is met.' },
  { icon: ShieldCheck, title: 'Integrity', body: 'We conduct our business with the highest ethical standards, ensuring transparency, honesty and fairness in all our dealings.' },
  { icon: Award, title: 'Quality', body: 'We hold every vehicle, part and shipment to a high standard, so what arrives is exactly what was promised.' },
  { icon: Lightbulb, title: 'Innovation', body: 'We keep improving how we buy, ship and track — using better tools to make the journey simpler for you.' },
  { icon: Sparkles, title: 'Excellence', body: 'We aim higher than “good enough” at every step, from the first bid to the final handover.' },
]

const STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: UserPlus, title: 'Register', body: 'Start by registering for access to our services and your live tracking portal.' },
  { icon: Gavel, title: 'Bid & buy', body: 'Bid on your chosen cars through Al Ahmari, across our various auction partners.' },
  { icon: Navigation, title: 'Track shipment', body: 'Monitor your shipment’s progress through Al Ahmari’s live tracking system.' },
  { icon: KeyRound, title: 'Receive your car', body: 'Take delivery of your purchased car, completing the Al Ahmari process.' },
]

const OFFICES: { flag: string; name: string; region: string; address: string; phone: string; phoneHref: string; email: string }[] = [
  {
    flag: '🇦🇪',
    name: 'Al Ahmari Used Cars LLC',
    region: 'Sharjah, UAE',
    address: 'Sajaa Industrial Area, Sharjah',
    phone: '+971 56 775 2214',
    phoneHref: 'tel:+971567752214',
    email: 'info@hebautogroup.com',
  },
  {
    flag: '🇨🇦',
    name: 'Heb-Auto Group',
    region: 'Ontario, Canada',
    address: '1861 O’Connor Drive, North York, Ontario',
    phone: '+1 (647) 468 1071',
    phoneHref: 'tel:+16474681071',
    email: 'info@hebautogroup.com',
  },
]

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export function AboutPage() {
  const [openValue, setOpenValue] = useState(0)

  return (
    <>
      {/* Hero — intro + a live look at the customer platform */}
      <section className="relative overflow-hidden border-b border-line bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="pointer-events-none absolute -top-28 right-[-6rem] size-[460px] rounded-full bg-brand-500/5 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb page="About Us" />
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div className="max-w-2xl">
              <Kicker>About Al Ahmari Used Cars</Kicker>
              <h1 className="mt-4 font-display text-[38px] leading-[1.04] font-bold tracking-[-0.02em] text-slate-900 sm:text-[52px]">A premier automotive procurement &amp; shipping partner</h1>
              <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-slate-500">
                Al Ahmari Used Cars Trading LLC facilitates seamless vehicle and auto-parts transactions between North America and the UAE — handled end to end, with professionalism and customer satisfaction at the core.
              </p>
            </div>

            <Reveal dir="left" delay={120} className="relative lg:pl-4">
              <div className="pointer-events-none absolute -top-8 -right-8 size-56 rounded-full bg-brand-500/10 blur-3xl" aria-hidden />
              <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-900 shadow-[0_40px_90px_-42px_rgb(16_24_40/0.55)] ring-1 ring-black/5">
                {/* browser chrome */}
                <div className="flex items-center gap-2 border-b border-white/10 bg-ink-900 px-4 py-3">
                  <span className="size-3 rounded-full bg-[#ff5f57]" />
                  <span className="size-3 rounded-full bg-[#febc2e]" />
                  <span className="size-3 rounded-full bg-[#28c840]" />
                  <div className="mx-auto flex items-center gap-2 rounded-md bg-white/10 px-3 py-1 text-[11px] font-medium text-white/55">
                    <ShieldCheck className="size-3 text-brand-400" /> Al Ahmari · Client Portal
                  </div>
                </div>
                <img
                  src="/images/portal.webp"
                  alt="The Al Ahmari customer platform showing live shipment status for every vehicle"
                  className="block w-full"
                  loading="lazy"
                />
              </div>

              {/* floating status chip */}
              <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-slate-900 shadow-[var(--shadow-pop)] sm:left-10">
                <span className="flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Navigation className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-[13px] leading-none font-semibold">Real-time tracking</p>
                  <p className="mt-1 text-[11.5px] text-slate-400">Every car, every stage</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Company overview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
          <Reveal dir="right" className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img src="/images/dealer.jpg" alt="Vehicles prepared for export at our yard" className="aspect-[5/4] w-full object-cover" />
            </div>
            <div className="absolute -right-3 bottom-6 rounded-2xl bg-ink-900 px-5 py-4 text-white shadow-[var(--shadow-pop)] sm:-right-6">
              <p className="font-display text-[26px] leading-none font-bold">3,000+</p>
              <p className="mt-1 text-[12px] text-white/60">Vehicles shipped</p>
            </div>
          </Reveal>
          <div>
            <Heading kicker="Company overview" title="Seamless transactions, North America to the UAE" />
            <div className="mt-6 space-y-4">
              {OVERVIEW.map((p) => (
                <p key={p.slice(0, 24)} className="text-[15px] leading-relaxed text-slate-500">
                  {p}
                </p>
              ))}
            </div>
            <Stagger className="mt-7 space-y-3">
              {OVERVIEW_HIGHLIGHTS.map((b) => (
                <StaggerItem key={b} className="flex items-start gap-3 text-[14.5px] text-slate-700">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
                    <span className="size-1.5 rounded-full bg-brand-500" />
                  </span>
                  {b}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="relative overflow-hidden bg-ink-900 py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -top-24 -right-16 size-80 rounded-full bg-brand-500/15 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading dark kicker="What drives us" title="Vision & mission" lede="Where we are headed, and how we get there — the thinking behind every shipment we handle." />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {PILLARS.map((p, i) => {
              const Icon = p.icon
              return (
                <Reveal key={p.label} delay={i * 110} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition-colors duration-300 hover:border-brand-500/40">
                  <div className="pointer-events-none absolute -top-16 -right-10 size-40 rounded-full bg-brand-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 lg:opacity-0" aria-hidden />
                  <div className="relative">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/30">
                      <Icon className="size-6" strokeWidth={1.75} />
                    </span>
                    <Kicker dark>{p.label}</Kicker>
                    <h3 className="mt-3 font-display text-[22px] leading-tight font-semibold text-white sm:text-[24px]">{p.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/65">{p.body}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our values */}
      <section className="bg-canvas py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading kicker="What we stand for" title="Our values" lede="Five principles that shape how we buy, ship and look after every customer." />
            <div className="mt-7 flex items-center gap-4 rounded-2xl border border-line bg-white p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                <Rocket className="size-5" strokeWidth={1.75} />
              </span>
              <p className="text-[14px] leading-relaxed text-slate-600">
                We strive to exceed expectations — offering unparalleled service quality and reliability on every transaction.
              </p>
            </div>
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {VALUES.map((v, i) => {
              const active = openValue === i
              const Icon = v.icon
              return (
                <li key={v.title}>
                  <button
                    onClick={() => setOpenValue(active ? -1 : i)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={active}
                  >
                    <span className="flex items-center gap-4">
                      <span className={cnBadge(active)}>
                        <Icon className="size-5" strokeWidth={1.75} />
                      </span>
                      <span className={`text-[16px] font-medium transition-colors ${active ? 'text-brand-600' : 'text-slate-900 group-hover:text-brand-600'}`}>{v.title}</span>
                    </span>
                    <span className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${active ? 'border-brand-500 bg-brand-500 text-white' : 'border-line text-slate-400 group-hover:border-brand-300'}`}>
                      <ChevronDown className={`size-4 transition-transform duration-300 ${active ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                  <div className={`grid overflow-hidden transition-all duration-300 ease-out ${active ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <p className="overflow-hidden pr-10 pl-[3.75rem] text-[14.5px] leading-relaxed text-slate-500">{v.body}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading kicker="Steps of cooperation" title="How we work" lede="Four simple steps — from signing up to the keys in your hand." />
          <Stagger className="relative mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-brand-200 via-brand-300 to-brand-200 lg:block" aria-hidden />
            {STEPS.map((s, i) => {
              const Icon = s.icon
              return (
                <StaggerItem key={s.title} className="relative">
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-500 font-display text-[18px] font-bold text-white shadow-lg shadow-brand-500/30">
                      {i + 1}
                    </span>
                    <Icon className="size-7 text-brand-500" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-display text-[18px] font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-slate-500">{s.body}</p>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* Our offices */}
      <section className="bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading kicker="Where to find us" title="Our offices" lede="Two hubs, one team — handling your vehicles on both sides of the route." />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {OFFICES.map((o, i) => (
              <Reveal key={o.region} delay={i * 110} className="group rounded-3xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[var(--shadow-card)] sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-canvas text-[24px] ring-1 ring-inset ring-line">{o.flag}</span>
                  <div>
                    <h3 className="font-display text-[18px] font-semibold text-slate-900">{o.name}</h3>
                    <p className="text-[13.5px] font-medium text-brand-600">{o.region}</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3.5 text-[14px] text-slate-600">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-brand-500" /> {o.address}
                  </li>
                  <li>
                    <a href={o.phoneHref} className="inline-flex items-center gap-3 transition hover:text-brand-600">
                      <PhoneCall className="size-4 text-brand-500" /> {o.phone}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${o.email}`} className="inline-flex items-center gap-3 transition hover:text-brand-600">
                      <Mail className="size-4 text-brand-500" /> {o.email}
                    </a>
                  </li>
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuoteBand
        title="Looking for a dependable shipping partner?"
        body="Reach out today for a clear, all-in quote and a realistic timeline — auction to your door in the UAE."
        primary="Get a quote"
        secondary="Contact us"
      />
    </>
  )
}

/** Value-row icon badge: filled coral when its row is open. */
function cnBadge(active: boolean) {
  return [
    'flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
    active ? 'bg-brand-500 text-white' : 'bg-brand-500/10 text-brand-600 group-hover:bg-brand-500/20',
  ].join(' ')
}

export default AboutPage
