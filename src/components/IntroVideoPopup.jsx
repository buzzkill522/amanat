import { useEffect, useRef, useState } from 'react'
import { Hand, X } from 'lucide-react'
import VideoPlayer from '@/components/VideoPlayer.jsx'
import { introVideo, site } from '@/config/site.js'
import { useProgress } from '@/hooks/useProgress.jsx'
import { useT } from '@/i18n/LanguageProvider.jsx'

/**
 * The welcome video, in a popup. Opened by the reader - the signer card on the
 * home page cover is the button - never by itself.
 *
 *  - Until public/intro/intro.mp4 exists, the popup says the video is coming
 *    soon instead of showing a player that can only fail.
 *  - A native <dialog> opened with showModal(): focus moves into it, the page
 *    behind is inert, and Escape closes it - no hand-rolled focus trap.
 *  - The video still waits for Play, like every video on this site.
 */
export default function IntroVideoPopup({ open, onClose }) {
  const t = useT()
  const { settings, setSetting } = useProgress()
  const dialogRef = useRef(null)
  // 'checking' | 'ready' | 'missing'
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    if (!open) return undefined
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    if (!introVideo.src) { setStatus('missing'); return undefined }
    let cancelled = false
    // A missing file on this host comes back as index.html with a 200 (the
    // SPA rewrite), so the status alone proves nothing - check it is video.
    fetch(introVideo.src, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || ''
        if (!cancelled) setStatus(res.ok && type.startsWith('video/') ? 'ready' : 'missing')
      })
      .catch(() => { if (!cancelled) setStatus('missing') })
    return () => { cancelled = true }
  }, [open])

  function close() {
    dialogRef.current?.close()
    onClose()
  }

  // Unmounting the player when closed is what stops the video if it was playing.
  if (!open) return null

  const heading = t('intro.heading', { name: site.name })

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
              {heading}
            </h2>
            {status === 'ready' && <p className="mt-1 text-base text-muted">{t('intro.lead')}</p>}
          </div>
          <button type="button" onClick={close} className="btn-secondary shrink-0">
            <X className="h-5 w-5" aria-hidden="true" />
            {t('intro.close')}
          </button>
        </div>

        {status === 'ready' && (
          <div className="mt-6">
            <VideoPlayer
              video={introVideo}
              title={heading}
              captionsOn={settings.captionsOn}
              onCaptionsChange={(v) => setSetting('captionsOn', v)}
              playbackRate={settings.playbackRate}
              onPlaybackRateChange={(v) => setSetting('playbackRate', v)}
              signPanel={Boolean(introVideo.signInterpreter?.src)}
            />
          </div>
        )}

        {status === 'missing' && (
          <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl bg-stage-deep px-6 py-14 text-center text-stage-ink">
            <Hand className="h-12 w-12" aria-hidden="true" />
            <p className="text-xl font-extrabold">{t('intro.soon')}</p>
            <p className="max-w-md text-base text-stage-muted">{t('intro.soonText')}</p>
          </div>
        )}

        {status === 'checking' && (
          <p role="status" className="mt-6 py-14 text-center text-base text-muted">{t('loading.page')}</p>
        )}
      </div>
    </dialog>
  )
}
