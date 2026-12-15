import { ArrowRight, CheckCircle2, ChevronDown, Clock, Mail, MapPin, MessageSquare, PhoneCall, type LucideIcon } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { toast } from 'sonner'
import { ApiError, http } from '@/lib/http'
import { cn } from '@/lib/utils'
import { PageHero } from './site-layout'

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const TRUST: string[] = ['Replies within one business day', 'All-in quotes, no surprises', 'No obligation']

const OFFICES: { tag: string; address: string }[] = [
  { tag: 'UAE office', address: 'Sajaa Industrial Area, Sharjah, United Arab Emirates' },
  { tag: 'Canada office', address: '1861 O’Connor Drive, North York, Ontario, Canada' },
]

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

/** One contact line inside the dark rail. */
function DarkRow({ icon: Icon, label, value, href }: { icon: LucideIcon; label: string; value: ReactNode; href?: string }) {
  const body = (
    <div className="flex items-start gap-3.5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-400 ring-1 ring-inset ring-white/10">
        <Icon className="size-[18px]" strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <p className="text-[12px] font-medium text-white/45">{label}</p>
        <p className="mt-0.5 text-[14px] leading-snug font-medium text-white/90">{value}</p>
      </div>
    </div>
  )
  return href ? (
    <a href={href} className="block transition hover:opacity-80">
      {body}
    </a>
  ) : (
    body
  )
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export function ContactPage() {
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
    <>
      <PageHero
        page="Contact"
        kicker="Start a shipment"
        title="Tell us the car and the destination"
        lede="We send back a clear, all-in quote and a realistic timeline. Questions about an existing shipment? We’re on hand."
        image="/images/register.jpg"
        imageAlt="Registering for an Al Ahmari shipping quote"
      >
        <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
          {TRUST.map((t) => (
            <li key={t} className="flex items-center gap-2 text-[14px] font-medium text-slate-600">
              <CheckCircle2 className="size-[18px] shrink-0 text-brand-500" /> {t}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Split card — dark contact rail + light form */}
      <section className="bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-[28px] border border-line bg-white shadow-[var(--shadow-pop)] lg:grid-cols-[0.92fr_1.08fr]">
            {/* dark rail */}
            <div className="relative overflow-hidden bg-ink-900 p-8 text-white sm:p-10">
              <div className="pointer-events-none absolute -top-20 -right-16 size-72 rounded-full bg-brand-500/20 blur-3xl" aria-hidden />
              <div className="relative">
                <h2 className="font-display text-[22px] font-semibold text-white sm:text-[24px]">Talk to a real person</h2>
                <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-white/55">Call, email or send the form — the same team handles every shipment, origin to destination.</p>

                <div className="mt-8 space-y-5">
                  <DarkRow icon={Mail} label="Email" value="info@hebautogroup.com" href="mailto:info@hebautogroup.com" />
                  <DarkRow icon={PhoneCall} label="UAE" value="+971 56 775 2214" href="tel:+971567752214" />
                  <DarkRow icon={PhoneCall} label="Canada" value="+1 647 468 1071 · +1 647 822 5013" href="tel:+16474681071" />
                </div>

                <div className="my-8 h-px bg-white/10" />

                <div className="space-y-5">
                  {OFFICES.map((o) => (
                    <DarkRow key={o.tag} icon={MapPin} label={o.tag} value={o.address} />
                  ))}
                  <DarkRow icon={Clock} label="Hours" value="Mon–Sat, 9:00 AM – 7:00 PM (GST)" />
                </div>
              </div>
            </div>

            {/* form */}
            <form onSubmit={onSubmit} className="p-6 sm:p-10">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="size-5 text-brand-500" />
                <h2 className="font-display text-[19px] font-semibold text-slate-900">Request a shipping quote</h2>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
                <p className="mt-2 text-[12px] leading-relaxed text-slate-400">Select only if you’re a business looking to import or export vehicles.</p>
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
              <p className="mt-3 text-[12.5px] text-slate-400">We reply within one business day. Your details are only used to answer your enquiry.</p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactPage
