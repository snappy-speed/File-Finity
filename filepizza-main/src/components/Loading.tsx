import React, { JSX } from 'react'

export default function Loading({ text }: { text: string }): JSX.Element {
  return (
    <div className="flex flex-col items-center">
      <p className="mt-2 text-sm font-medium text-[color:var(--text-secondary)]">
        {text}
      </p>
    </div>
  )
}
