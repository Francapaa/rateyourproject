'use client'

import { useEffect, useRef, useState } from 'react'
import { CARD_HEIGHT, CARD_WIDTH, renderShareCard, shareProjectName } from '@/lib/chat/share-card'
import type { AnalysisResult } from '@/types/analysis'

interface ShareScorecardProps {
  result: AnalysisResult
}

export function ShareScorecard({ result }: ShareScorecardProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [image, setImage] = useState<{ file: File; url: string } | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const preview = canvas.current
    if (!preview) return
    let active = true
    let downloadURL = ''
    renderShareCard(preview, result).then((file) => {
      if (!active) return
      downloadURL = URL.createObjectURL(file)
      setImage({ file, url: downloadURL })
    }).catch(() => {
      if (active) setError('Could not create the scorecard.')
    })
    return () => {
      active = false
      if (downloadURL) URL.revokeObjectURL(downloadURL)
    }
  }, [result])

  const canShare = Boolean(image && typeof navigator !== 'undefined' && navigator.canShare?.({ files: [image.file] }))

  async function share() {
    if (!image) return
    setError('')
    try {
      await navigator.share({ title: 'RateYourProject scorecard', files: [image.file] })
    } catch (cause) {
      if (!(cause instanceof DOMException && cause.name === 'AbortError')) {
        setError('Sharing failed. You can still download the PNG.')
      }
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-surface-950 transition hover:bg-accent-light focus-visible:outline-white"
      >
        Share scorecard
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="scorecard-heading"
        className="max-h-[96dvh] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-2xl border border-surface-700 bg-surface-900 p-5 text-white backdrop:bg-black/80"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id="scorecard-heading" className="font-display text-xl font-bold">Your shareable scorecard</h2>
          <button type="button" onClick={() => dialog.current?.close()} className="rounded-lg px-2 py-1 text-sm text-muted-light hover:bg-surface-800 focus-visible:outline-accent">
            Close
          </button>
        </div>
        <canvas
          ref={canvas}
          width={CARD_WIDTH}
          height={CARD_HEIGHT}
          role="img"
          aria-label={`Scorecard for ${shareProjectName(result)} with overall score and six dimensions`}
          className={`mx-auto h-auto max-h-[65dvh] max-w-full rounded-lg object-contain ${image ? 'block' : 'hidden'}`}
        />
        {!image && !error && <p role="status" className="py-8 text-center text-muted-light">Preparing scorecard…</p>}
        {error && <p role="alert" className="mt-3 text-sm text-red-400">{error}</p>}
        {image && (
          <div className="mt-4 flex flex-wrap justify-end gap-2">
            <a
              href={image.url}
              download={image.file.name}
              className="rounded-xl border border-surface-600 px-4 py-2.5 text-sm font-semibold hover:bg-surface-800 focus-visible:outline-accent"
            >
              Download PNG
            </a>
            {canShare && (
              <button type="button" onClick={share} className="rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-surface-950 focus-visible:outline-white">
                Share image
              </button>
            )}
          </div>
        )}
      </dialog>
    </>
  )
}
