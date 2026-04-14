import React, { JSX } from 'react'

export default function TitleText({
  children,
}: {
  children: React.ReactNode
}): JSX.Element {
  return (
    <p className="max-w-2xl text-center text-2xl font-semibold tracking-[-0.04em] text-[color:var(--text-primary)] sm:text-[2rem]">
      {children}
    </p>
  )
}
