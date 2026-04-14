'use client'

import React, { JSX } from 'react'

export function Footer(): JSX.Element {
  return (
    <>
      <div className="h-24" />
      <footer className="fixed bottom-0 left-0 right-0 z-20 px-4 pb-4">
        <div className="finity-panel mx-auto max-w-4xl px-5 py-3">
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-[color:var(--text-secondary)]">
              File Finity shares files directly between browsers. Nothing is
              stored on the server.
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--text-tertiary)]">
              Keep the sender tab open until the transfer finishes
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
