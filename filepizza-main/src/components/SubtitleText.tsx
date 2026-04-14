import React, { JSX } from 'react'

export default function SubtitleText({
  children,
}: {
  children: React.ReactNode
}): JSX.Element {
  return (
    <p className="max-w-xl text-center text-sm leading-6 text-[color:var(--text-secondary)] sm:text-[0.96rem]">
      {children}
    </p>
  )
}
