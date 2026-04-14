import React, { JSX } from 'react'

function getTypeColor(fileType: string): string {
  if (fileType.startsWith('image/'))
    return 'bg-blue-500/10 text-blue-700 dark:text-blue-200'
  if (fileType.startsWith('text/'))
    return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-200'
  if (fileType.startsWith('audio/'))
    return 'bg-amber-500/10 text-amber-700 dark:text-amber-200'
  if (fileType.startsWith('video/'))
    return 'bg-rose-500/10 text-rose-700 dark:text-rose-200'
  return 'bg-slate-500/10 text-slate-700 dark:text-slate-200'
}

export default function TypeBadge({ type }: { type: string }): JSX.Element {
  return (
    <div
      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${getTypeColor(
        type,
      )} transition-all duration-300`}
    >
      {type}
    </div>
  )
}
