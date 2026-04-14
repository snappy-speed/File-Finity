import { JSX } from 'react'

function BrandIcon(): JSX.Element {
  return (
    <div className="brand-mark__icon" aria-hidden="true">
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 text-blue-600 dark:text-blue-300"
      >
        <path
          d="M7 16L17 6M17 6H9.75M17 6V13.25"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 8.75V16.25C6 17.2165 6.7835 18 7.75 18H15.25"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
        />
      </svg>
    </div>
  )
}

export default function Wordmark(): JSX.Element {
  return (
    <div className="brand-mark" aria-label="File Finity logo" role="img">
      <BrandIcon />
      <div className="text-left">
        <span className="brand-mark__eyebrow">Direct Browser Transfer</span>
        <span className="brand-mark__word">File Finity</span>
      </div>
    </div>
  )
}
