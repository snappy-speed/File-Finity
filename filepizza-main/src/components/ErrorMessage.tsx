import { JSX } from 'react'

export function ErrorMessage({ message }: { message: string }): JSX.Element {
  return (
    <div
      className="finity-subpanel w-full border-red-300/50 bg-red-500/8 px-4 py-3 text-sm text-red-700 dark:text-red-200"
      role="alert"
    >
      <span className="block sm:inline">{message}</span>
    </div>
  )
}
