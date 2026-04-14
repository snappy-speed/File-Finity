import React, { JSX } from 'react'
import Spinner from './Spinner'
import Wordmark from './Wordmark'

export default function PageShell({
  children,
  direction = 'up',
  maxWidthClassName = 'max-w-5xl',
}: {
  children: React.ReactNode
  direction?: 'up' | 'down'
  maxWidthClassName?: string
}): JSX.Element {
  return (
    <div className="page-shell">
      <div
        className={`finity-panel panel-enter mx-auto w-full ${maxWidthClassName} px-4 py-6 sm:px-8 sm:py-8`}
      >
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <Spinner direction={direction} />
          <Wordmark />
        </div>
        {children}
      </div>
    </div>
  )
}
