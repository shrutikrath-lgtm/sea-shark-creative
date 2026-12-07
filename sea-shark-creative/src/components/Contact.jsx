import { Mail, Phone, Instagram, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import MagneticButton from './ui/MagneticButton'
import { contact, contactSection } from '../data/content'

const details = [
  { Icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { Icon: Phone, label: 'Phone', value: contact.phoneDisplay, href: `tel:+${contact.countryCode}${contact.phone}` },
  { Icon: Instagram, label: 'Instagram', value: contact.instagramHandle, href: contact.instagramUrl },
  { Icon: MapPin, label: 'Location', value: contact.location },
]

export default function Contact() {
  return (
    <Section id="contact" tone="ocean" className="relative overflow-hidden">
      {/* Atmospheric ocean depth glow */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-cobalt/40 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-0 h-[26rem] w-[26rem] rounded-full bg-sand/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
        <Reveal variant="clip" className="min-w-0">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-sand/70">
            {contactSection.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,6vw,6.2rem)] font-medium leading-[0.98] tracking-[-0.03em] text-sand">
            {contactSection.heading}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-sand/80">
            {contactSection.text}
          </p>

          <div className="mt-10 flex flex-wrap gap-3.5">
            <MagneticButton href={`mailto:${contact.email}`} variant="primary" cursorLabel="EMAIL">
              <Mail size={17} aria-hidden="true" />
              <span>Email Us</span>
            </MagneticButton>

            <MagneticButton
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              cursorLabel="CHAT"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>WhatsApp</span>
            </MagneticButton>

            <MagneticButton
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              cursorLabel="IG"
            >
              <Instagram size={17} aria-hidden="true" />
              <span>Instagram</span>
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0">
          <dl className="divide-y divide-sand/15 rounded-3xl border border-sand/20 bg-abyss/55 px-5 py-3 backdrop-blur-xl sm:px-9">
            {details.map(({ Icon, label, value, href }) => (
              <div key={label} className="group flex items-center justify-between gap-3 py-6 sm:gap-4">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sand/20 text-sand sm:h-11 sm:w-11">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs uppercase tracking-[0.2em] text-sand/55">{label}</dt>
                    <dd className="mt-0.5 break-words font-sans text-[13px] font-semibold text-sand sm:font-display sm:text-xl sm:font-medium">
                      {href ? (
                        <a
                          href={href}
                          data-cursor="OPEN"
                          className="hover:underline"
                          {...(href.startsWith('http')
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                        >
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
                {href && (
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-sand/45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sand"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
