import React, { JSX } from 'react'

export default function UnlockButton({
  onClick,
}: {
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}): JSX.Element {
  return (
    <button onClick={onClick} className="button-primary">
      Unlock transfer
    </button>
  )
}
