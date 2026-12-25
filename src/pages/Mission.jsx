import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, BriefcaseBusiness, ExternalLink, Eye, Handshake, MapPin, Trophy, Users } from 'lucide-react'
import PartnerCTA from '@/components/PartnerCTA.jsx'
import usePageTitle from '@/hooks/usePageTitle.js'
import { useT } from '@/i18n/LanguageProvider.jsx'

// TEACH: Training and Educational Centre for Hearing Impaired.
const TEACH_MAPS = 'https://www.google.com/maps/search/?api=1&query=TEACH+Training+and+Educational+Centre+for+Hearing+Impaired'

const PRINCIPLES = [
  { key: 'access', icon: Eye },
  { key: 'practice', icon: BookOpen },
  { key: 'pace', icon: Users },
]

export default function Mission() {
  const t = useT()
  usePageTitle(t('nav.mission'))

  return (
    <div className="space-y-12 sm:space-y-16">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <header className="min-w-0 space-y-5">
        <p className="inline-block rounded-full bg-gold-100 px-4 py-2 font-bold text-gold-600">
          {t('nav.mission')}
        </p>
        <h1 className="text-4xl font-extrabold leading-tight text-ink sm:text-5xl sm:leading-tight">
          {t('mission.heading')}
        </h1>
        <p className="text-xl leading-relaxed text-muted">{t('mission.lead')}</p>
      </header>
      <figure className="min-w-0">
        <img
          src="/mission-learning.jpg"
          alt={t('mission.image.alt')}
          width={1536}
          height={1024}
          decoding="async"
          className="h-auto w-full rounded-3xl"
        />
      </figure>
      </div>

      <section aria-labelledby="mission-why" className="rounded-3xl bg-gold-100 p-6 sm:p-8">
        <h2 id="mission-why" className="text-2xl font-extrabold text-ink">{t('mission.why.heading')}</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink">{t('mission.why.text')}</p>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink">{t('mission.opportunity')}</p>
      </section>

      <section aria-labelledby="mission-principles">
        <h2 id="mission-principles" className="text-3xl font-extrabold text-ink">{t('mission.principles')}</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {PRINCIPLES.map(({ key, icon: Icon }) => (
            <div key={key} className="space-y-3">
              <Icon className="h-8 w-8 text-gold-600" aria-hidden="true" />
              <h3 className="text-xl font-extrabold text-ink">{t(`mission.${key}.heading`)}</h3>
              <p className="text-lg leading-relaxed text-muted">{t(`mission.${key}.text`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="mission-impact" className="overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-10">
        <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em] text-gold-500">
          <Trophy className="h-4 w-4" aria-hidden="true" />
          {t('mission.impact.eyebrow')}
        </p>
        <h2 id="mission-impact" className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl">{t('mission.impact.heading')}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
          <p className="text-7xl font-extrabold leading-none text-gold-500 sm:text-8xl" aria-hidden="true">2</p>
          <div>
            <h3 className="flex items-center gap-2 text-2xl font-extrabold">
              <BriefcaseBusiness className="h-6 w-6 shrink-0 text-gold-500" aria-hidden="true" />
              {t('mission.impact.placed.heading')}
            </h3>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/85">{t('mission.impact.placed.text')}</p>
          </div>
        </div>
        <p className="mt-8 max-w-3xl border-t border-white/20 pt-6 text-lg font-bold leading-relaxed">{t('mission.impact.close')}</p>
      </section>

      <section aria-labelledby="mission-partners" className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em] text-gold-600">
            <Handshake className="h-4 w-4" aria-hidden="true" />
            {t('mission.partners.eyebrow')}
          </p>
          <h2 id="mission-partners" className="text-3xl font-extrabold text-ink">{t('mission.partners.heading')}</h2>
          <p className="text-lg leading-relaxed text-muted">{t('mission.partners.lead')}</p>
        </div>
        <article className="card flex flex-col gap-4 border-2 border-gold-500 p-6 sm:flex-row sm:items-start sm:p-8">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold-100 text-xl font-extrabold text-ink" aria-hidden="true">T</span>
          <div className="space-y-3">
            <h3 className="text-2xl font-extrabold text-ink">{t('mission.partners.teach.name')}</h3>
            <p className="text-sm font-bold uppercase tracking-[0.1em] text-gold-700">{t('mission.partners.teach.full')}</p>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">{t('mission.partners.teach.text')}</p>
            <a href={TEACH_MAPS} target="_blank" rel="noopener noreferrer" className="tap-target gap-2 font-extrabold text-ink underline decoration-2 underline-offset-4">
              <MapPin className="h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
              {t('mission.partners.teach.map')}
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">{t('careers.newTab')}</span>
            </a>
          </div>
        </article>
      </section>

      <PartnerCTA id="mission-partner" />

      <section aria-labelledby="mission-timeline" className="space-y-6">
        <h2 id="mission-timeline" className="text-3xl font-extrabold">{t('mission.timeline')}</h2>
        <ol className="space-y-6 border-l-2 border-gold-700 pl-6 sm:pl-8">
          {['now', 'next', 'review'].map((key, index) => <li key={key} className="relative">
            <span aria-hidden="true" className="absolute -left-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-gold-700 bg-gold-500 font-bold text-[#161616] sm:-left-12">{index + 1}</span>
            <h3 className="text-xl font-extrabold">{t(`mission.${key}`)}</h3>
            <p className="mt-2 max-w-2xl text-lg text-muted">{t(`mission.${key}Text`)}</p>
          </li>)}
        </ol>
      </section>
      <section aria-labelledby="mission-progress" className="rounded-3xl bg-brand-50 p-6 sm:p-8">
        <h2 id="mission-progress" className="text-2xl font-extrabold text-ink">{t('mission.progress.heading')}</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{t('mission.progress.text')}</p>
        <Link to="/teachers#accessibility" className="tap-target mt-4 font-bold text-ink underline decoration-2 underline-offset-4">
          {t('mission.progress.link')}
        </Link>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link to="/lessons" className="btn-primary">
          {t('mission.lessons')} <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
        <Link to="/teachers" className="btn-secondary">{t('mission.teachers')}</Link>
      </div>
    </div>
  )
}
