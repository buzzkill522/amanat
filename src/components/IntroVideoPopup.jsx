import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import VideoPlayer from '@/components/VideoPlayer.jsx'
import { introVideo, site } from '@/config/site.js'
import { useProgress } from '@/hooks/useProgress.jsx'
import { useT } from '@/i18n/LanguageProvider.jsx'

const HIDE_KEY = 'amanat:intro-hidden'
const SEEN_KEY = 'amanat:intro-seen'

// Both storages can throw (private mode, blocked site data). Failing closed on
// read would hide the video from everyone in that state, so a failed read
// counts as "not hidden" and a failed write is simply forgotten.
function readFlag(storage, key) {
  try { return window[storage].getItem(key) === '1' } catch { return false }
}
function writeFlag(storage, key) {
  try { window[storage].setItem(key, '1') } catch { /* nothing to keep it in */ }
}

/**
 * The welcome video, opened over the page the moment the site loads.
 *
 *  - Shows once per visit (per browser tab session), on whichever page the
 *    visitor lands on, until they tick "Don't show this again".
 *  - Only opens once the video file is confirmed to exist, so nobody is shown
 *    an empty player before the video has been made.
 *  - A native <dialog> opened with showModal(): focus moves into it, the page
 *    behind is inert, and Escape closes it - no hand-rolled focus trap.
 *  - The popup opens by itself; the video still waits for Play, like every
 *    video on this site. Nothing starts making sound on its own.
 */
export default function IntroVideoPopup() {
  const t = useT()
  const { settings, setSetting } = useProgress()
  const dialogRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [dontShow, setDontShow] = useState(false)

  useEffect(() => {
    if (!introVideo.src) return
    if (readFlag('localStorage', HIDE_KEY) || readFlag('sessionStorage', SEEN_KEY)) return
    let cancelled = false
    // A missing file on this host comes back as index.html with a 200 (the
    // SPA rewrite), so the status alone proves nothing - check it is video.
    fetch(introVideo.src, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || ''
        if (!cancelled && res.ok && type.startsWith('video/')) setOpen(true)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && dialog && !dialog.open) dialog.showModal()
  }, [open])

  function close() {
    writeFlag('sessionStorage', SEEN_KEY)
    if (dontShow) writeFlag('localStorage', HIDE_KEY)
    dialogRef.current?.close()
    // Unmounting the player is what stops the video if it was playing.
    setOpen(false)
  }

  if (!open) return null

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="intro-popup-heading"
      onCancel={(e) => { e.preventDefault(); close() }}
      className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-3xl bg-surface p-0 text-ink shadow-xl backdrop:bg-black/70"
    >
      <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="intro-popup-heading" className="text-2xl font-extrabold sm:text-3xl">
              {t('intro.heading', { name: site.name })}
            </h2>
            <p className="mt-1 text-base text-muted">{t('intro.lead')}</p>
          </div>
          <button type="button" onClick={close} className="btn-secondary shrink-0">
            <X className="h-5 w-5" aria-hidden="true" />
            {t('intro.close')}
          </button>
        </div>

        <div className="mt-6">
          <VideoPlayer
            video={introVideo}
            title={t('intro.heading', { name: site.name })}
            captionsOn={settings.captionsOn}
            onCaptionsChange={(v) => setSetting('captionsOn', v)}
            playbackRate={settings.playbackRate}
            onPlaybackRateChange={(v) => setSetting('playbackRate', v)}
            signPanel={Boolean(introVideo.signInterpreter?.src)}
          />
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="tap-target cursor-pointer gap-3 text-base font-bold">
            <input
              type="checkbox"
              checked={dontShow}
              onChange={(e) => setDontShow(e.target.checked)}
              className="h-6 w-6 accent-brand-600"
            />
            {t('intro.dontShow')}
          </label>
          <button type="button" onClick={close} className="btn-primary">
            {t('intro.start')}
          </button>
        </div>
      </div>
    </dialog>
  )
}
