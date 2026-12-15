import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Heading, PageHero, QuoteBand } from './site-layout'

interface ServiceContent {
  title: string
  lede: string
  image: string
  introTitle: string
  intro: string
  points: { title: string; body: string }[]
}

export const SERVICE_PAGES: Record<string, ServiceContent> = {
  'car-sales': {
    title: 'Car Sales',
    lede: 'A wide selection of vehicles from North America, bought and shipped to you in the UAE — seamlessly.',
    image: '/images/dealer.jpg',
    introTitle: 'The car you want, sourced and delivered',
    intro: 'Al Ahmari gives you access to a broad inventory of vehicles from the USA and Canada. We handle the purchase, paperwork and shipping, so your car arrives in the UAE ready to drive.',
    points: [
      { title: 'Wide selection', body: 'Sedans, SUVs and trucks from trusted North American sources.' },
      { title: 'Seamless purchase', body: 'We manage the buy, the title and the export paperwork.' },
      { title: 'Delivered to you', body: 'Shipped and cleared to your city in the UAE.' },
    ],
  },
  'bid-buy': {
    title: 'Bid & Buy',
    lede: 'Bidding, purchasing and shipping from Canada and the USA to the UAE — handled by one team.',
    image: '/images/hero-auction.jpg',
    introTitle: 'Win the right car at the right price',
    intro: 'Car Bid & Buy by Al Ahmari streamlines acquisition from North American auctions. We bid on your behalf at Copart, IAAI and Manheim, secure the purchase, and move it straight into shipping.',
    points: [
      { title: 'Auction access', body: 'Copart, IAAI and Manheim — bid on your behalf.' },
      { title: 'Competitive buying', body: 'We aim for the best price, then handle the paperwork.' },
      { title: 'Straight to shipping', body: 'No gap between the win and the crossing.' },
    ],
  },
  warehousing: {
    title: 'Warehousing',
    lede: 'Secure vehicle storage, inventory management and logistics coordination across our network.',
    image: '/images/hero-warehouse.webp',
    introTitle: 'Your vehicles, safely held and tracked',
    intro: 'Our warehouses on both sides of the route keep vehicles secure between purchase and sailing. We manage inventory and coordinate logistics so every car moves efficiently and on time.',
    points: [
      { title: 'Secure storage', body: 'Protected, monitored facilities at key hubs.' },
      { title: 'Inventory managed', body: 'Every vehicle logged, photographed and tracked.' },
      { title: 'Logistics coordinated', body: 'Consolidated for efficient, timely shipping.' },
    ],
  },
  towing: {
    title: 'Towing',
    lede: 'Reliable towing that safely moves vehicles from purchase locations to our warehouses or ports.',
    image: '/images/hero-carrier.webp',
    introTitle: 'Safe transport, from the lot to the lane',
    intro: 'Al Ahmari’s towing moves your vehicle from the auction or dealer to the nearest warehouse or shipping point, loaded and strapped by our own crews and handled with care.',
    points: [
      { title: 'Lot or door pickup', body: 'Collection from auctions, dealers or your yard.' },
      { title: 'Careful handling', body: 'Loaded and secured by experienced crews.' },
      { title: 'Network-wide', body: 'Fast routing to the closest hub.' },
    ],
  },
  'auto-parts-shipping': {
    title: 'Auto Parts Shipping',
    lede: 'Secure, timely shipping of auto parts from Canada and the USA to the UAE.',
    image: '/images/car-is-shown.jpg',
    introTitle: 'Parts and vehicles, shipped with the same care',
    intro: 'Al Ahmari ships auto parts internationally alongside full vehicles, ensuring secure packaging, correct documentation and timely delivery from North America to the UAE.',
    points: [
      { title: 'From part to vehicle', body: 'Single components to complete cars.' },
      { title: 'Secure & documented', body: 'Proper packaging and customs paperwork.' },
      { title: 'Timely delivery', body: 'Reliable transit to your location in the UAE.' },
    ],
  },
  'port-clearance': {
    title: 'Port Clearance',
    lede: 'End-to-end customs clearance for smooth, efficient vehicle delivery in the UAE.',
    image: '/images/hero-dubai.webp',
    introTitle: 'Through customs, without the headache',
    intro: 'Al Ahmari handles port clearance from start to finish, managing customs documentation and procedures so your vehicle clears quickly and is delivered to you without surprises.',
    points: [
      { title: 'Documentation managed', body: 'All customs paperwork prepared and filed.' },
      { title: 'Smooth procedures', body: 'We navigate clearance so you don’t have to.' },
      { title: 'Final delivery', body: 'Cleared and delivered to your UAE address.' },
    ],
  },
}

export function ServiceDetailPage() {
  const { slug } = useParams()
  const data = slug ? SERVICE_PAGES[slug] : undefined
  if (!data) return <Navigate to="/services" replace />

  return (
    <>
      <PageHero page={data.title} kicker="Our services" title={data.title} lede={data.lede} image={data.image} imageAlt={data.title}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600">
            Get a quote <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <Link to="/services" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-6 py-3.5 text-[15px] font-semibold text-slate-700 transition hover:bg-slate-50">
            All services
          </Link>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading kicker="Overview" title={data.introTitle} lede={data.intro} />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {data.points.map((p) => (
              <div key={p.title} className="rounded-2xl border border-line bg-canvas p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[var(--shadow-card)]">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                  <CheckCircle2 className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display text-[16px] font-semibold text-slate-900">{p.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-500">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteBand title={`Ready to get started with ${data.title.toLowerCase()}?`} body="Tell us the vehicle and destination — we’ll send a clear, all-in quote and timeline." primary="Get a quote" secondary="Contact us" />
    </>
  )
}

export default ServiceDetailPage
