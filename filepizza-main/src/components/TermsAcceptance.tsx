'use client'

import { JSX, useState } from 'react'
import CancelButton from './CancelButton'

export default function TermsAcceptance(): JSX.Element {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <div className="flex justify-center">
        <span className="text-xs text-[color:var(--text-secondary)]">
          By selecting a file, you agree to{' '}
          <button
            onClick={() => setShowModal(true)}
            className="text-link font-medium underline"
            aria-label="View upload terms"
          >
            our terms
          </button>
          .
        </span>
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
              File Finity terms
            </h2>

            <div className="space-y-4 text-[color:var(--text-secondary)]">
              <ul className="list-none space-y-3">
                <li className="rounded-2xl border border-[color:var(--line)] bg-white/35 px-4 py-3 dark:bg-slate-900/35">
                  <span className="text-sm">
                    Files are shared directly between browsers with no server
                    storage.
                  </span>
                </li>
                <li className="rounded-2xl border border-[color:var(--line)] bg-white/35 px-4 py-3 dark:bg-slate-900/35">
                  <span className="text-sm">
                    Only upload files you have the right to share.
                  </span>
                </li>
                <li className="rounded-2xl border border-[color:var(--line)] bg-white/35 px-4 py-3 dark:bg-slate-900/35">
                  <span className="text-sm">
                    Share download links only with known recipients.
                  </span>
                </li>
                <li className="rounded-2xl border border-[color:var(--line)] bg-white/35 px-4 py-3 dark:bg-slate-900/35">
                  <span className="text-sm">
                    No illegal or harmful content allowed.
                  </span>
                </li>
              </ul>

              <p className="text-sm italic text-[color:var(--text-secondary)]">
                By uploading a file, you confirm that you understand and agree
                to these terms.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <CancelButton text="Got it" onClick={() => setShowModal(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
