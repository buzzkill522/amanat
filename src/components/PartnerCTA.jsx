import { BriefcaseBusiness, Handshake, Mail, MessageCircle, School, Video } from 'lucide-react'
import { site } from '@/config/site.js'
import { useT } from '@/i18n/LanguageProvider.jsx'

// Who we want to hear from, in the order a visitor is most likely to be one.
const AUDIENCES = [
  { key: 'ngo', icon: School },
  { key: 'employer', icon: BriefcaseBusiness },
  { key: 'signer', icon: Video },
]

/**
 * "Work with us": the landing spot for NGOs, employers and signers who reach
 * the site from an outreach email. Shown on the Careers and Mission pages.
 *
 * The button opens the visitor's own email app; nothing is sent from the site.
 * The email and WhatsApp buttons appear only when `site.partnerEmail` and
 * `site.partnerWhatsApp` are set in src/config/site.js.
 */
export default function PartnerCTA({ id = 'partner-cta' }) {
  const t = useT()
  const email = site.partnerEmail
  const href = email
    ? `mailto:${email}?subject=${encodeURIComponent(t('partner.subject'))}`
    : null
  const wa = site.partnerWhatsApp
  const waHref = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(t('partner.subject'))}` : null
  const waLabel = wa ? `+${wa.slice(0, 2)} ${wa.slice(2, 7)} ${wa.slice(7)}` : ''

  return (
    <section aria-labelledby={id} className="rounded-3xl border-2 border-gold-500 bg-gold-100 p-6 sm:p-10">
      <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em] text-gold-700">
        <Handshake className="h-4 w-4" aria-hidden="true" />
        {t('partner.eyebrow')}
      </p>
      <h2 id={id} className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
        {t('partner.heading')}
      </h2>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink">{t('partner.lead')}</p>

      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {AUDIENCES.map(({ key, icon: Icon }) => (
          <li key={key} className="card flex flex-col p-5">
            <Icon className="h-8 w-8 text-gold-600" aria-hidden="true" />
            <h3 className="mt-3 text-xl font-extrabold text-ink">{t(`partner.${key}.title`)}</h3>
            <p className="mt-2 leading-relaxed text-muted">{t(`partner.${key}.text`)}</p>
          </li>
        ))}
      </ul>

      {(href || waHref) && (
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {href && (
            <a href={href} className="btn-primary gap-2">
              <Mail className="h-5 w-5" aria-hidden="true" />
              {t('partner.cta')}
            </a>
          )}
          {waHref && (
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-secondary gap-2">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {t('partner.whatsapp')}
              <span className="sr-only">{t('careers.newTab')}</span>
            </a>
          )}
        </div>
      )}
      {(email || wa) && (
        <p className="mt-4 text-base font-bold text-ink">
          {[email, wa && `WhatsApp ${waLabel}`].filter(Boolean).join(' · ')}
        </p>
      )}
    </section>
  )
}
