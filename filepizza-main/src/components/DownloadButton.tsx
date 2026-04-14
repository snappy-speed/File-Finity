import React, { JSX } from 'react'

export default function DownloadButton({
  onClick,
}: {
  onClick?: React.MouseEventHandler
}): JSX.Element {
  return (
    <button id="download-button" onClick={onClick} className="button-primary">
      Receive files
    </button>
  )
}
