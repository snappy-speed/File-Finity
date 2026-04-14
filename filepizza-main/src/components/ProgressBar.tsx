import React, { JSX } from 'react'

export default function ProgressBar({
  value,
  max,
}: {
  value: number
  max: number
}): JSX.Element {
  const percentage = (value / max) * 100
  const isComplete = value === max

  return (
    <div
      id="progress-bar"
      className="relative h-12 w-full overflow-hidden rounded-full border border-[color:var(--line)] bg-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.48)] dark:bg-slate-900/40"
    >
      <div
        id="progress-bar-fill"
        className={`h-full rounded-full ${
          isComplete
            ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
            : 'bg-gradient-to-r from-blue-600 to-sky-400'
        } transition-all duration-300 ease-in-out`}
        style={{ width: `${percentage}%` }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          id="progress-percentage"
          className="text-sm font-semibold text-[color:var(--text-primary)]"
        >
          {Math.round(percentage)}%
        </span>
      </div>
    </div>
  )
}
