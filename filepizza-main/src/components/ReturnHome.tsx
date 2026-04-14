import { Link } from 'next-view-transitions'
import { JSX } from 'react'

export default function ReturnHome(): JSX.Element {
  return (
    <div className="flex justify-center">
      <Link href="/" className="text-link font-medium">
        Back to File Finity
      </Link>
    </div>
  )
}
