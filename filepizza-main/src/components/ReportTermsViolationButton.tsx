'use client'

import { JSX, useCallback, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useWebRTCPeer } from './WebRTCProvider'
import CancelButton from './CancelButton'

export default function ReportTermsViolationButton({
  uploaderPeerID,
  slug,
}: {
  uploaderPeerID: string
  slug: string
}): JSX.Element {
  const { peer } = useWebRTCPeer()
  const [showModal, setShowModal] = useState(false)
  const [isReporting, setIsReporting] = useState(false)

  const reportMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(`/api/destroy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      })
      if (!response.ok) {
        throw new Error('Failed to report transfer')
      }
      return response.json()
    },
  })

  const handleReport = useCallback(() => {
    try {
      setIsReporting(true)
      reportMutation.mutate()

      const conn = peer.connect(uploaderPeerID, {
        metadata: { type: 'report' },
      })

      const timeout = setTimeout(() => {
        conn.close()
        window.location.href = '/reported'
      }, 2000)

      conn.on('open', () => {
        clearTimeout(timeout)
        conn.close()
        window.location.href = '/reported'
      })
    } catch (error) {
      console.error('Failed to report transfer', error)
      setIsReporting(false)
    }
  }, [peer, reportMutation, slug, uploaderPeerID])

  return (
    <>
      <div className="flex justify-center">
        <button
          onClick={() => setShowModal(true)}
          className="text-sm text-red-600 transition hover:underline dark:text-red-300"
          aria-label="Report transfer"
        >
          Report a suspicious transfer
        </button>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setShowModal(false)}
        >
          <div
            className="finity-panel max-w-md w-full p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="modal-title"
              className="mb-4 text-xl font-semibold tracking-[-0.03em] text-[color:var(--text-primary)]"
            >
              Report this transfer?
            </h2>

            <div className="space-y-4 text-[color:var(--text-secondary)]">
              <p>
                Please report only if this transfer appears unsafe, unlawful, or
                clearly abusive.
              </p>

              <ul className="list-none space-y-3">
                <li className="rounded-2xl border border-[color:var(--line)] bg-white/35 px-4 py-3 dark:bg-slate-900/35">
                  Only share files you have the right to distribute.
                </li>
                <li className="rounded-2xl border border-[color:var(--line)] bg-white/35 px-4 py-3 dark:bg-slate-900/35">
                  Share links only with people you trust.
                </li>
                <li className="rounded-2xl border border-[color:var(--line)] bg-white/35 px-4 py-3 dark:bg-slate-900/35">
                  Illegal or harmful content is not allowed.
                </li>
              </ul>

              <p>
                Reporting will immediately stop new downloads for this link.
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <CancelButton onClick={() => setShowModal(false)} />
              <button
                disabled={isReporting}
                onClick={handleReport}
                className="button-danger"
                aria-label="Confirm report"
              >
                {isReporting ? 'Reporting...' : 'Report transfer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
