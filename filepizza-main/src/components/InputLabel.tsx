import React, { JSX } from 'react'

export default function InputLabel({
  children,
  hasError = false,
  tooltip,
}: {
  children: React.ReactNode
  hasError?: boolean
  tooltip?: string
}): JSX.Element {
  return (
    <div className="relative flex items-center gap-1">
      <label
        className={`mb-1 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] ${
          hasError ? 'text-red-500' : 'text-[color:var(--text-tertiary)]'
        }`}
      >
        {children}
      </label>
      {tooltip && (
        <div className="relative">
          <div
            className="peer cursor-help text-[11px] text-[color:var(--text-tertiary)] hover:opacity-80 focus:opacity-80"
            role="button"
            aria-label="Show tooltip"
            tabIndex={0}
          >
            i
          </div>
          <div className="pointer-events-none absolute left-full top-1/2 z-10 ml-1 -translate-y-1/2 opacity-0 transition-opacity duration-200 peer-hover:opacity-100 peer-focus:opacity-100">
            <div className="finity-subpanel w-[320px] rounded-2xl px-3 py-2 text-xs text-[color:var(--text-primary)]">
              {tooltip}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
