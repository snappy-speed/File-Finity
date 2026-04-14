import React, { JSX } from 'react'
import TypeBadge from './TypeBadge'

type UploadedFileLike = {
  fileName?: string
  type: string
}

export default function UploadFileList({
  files,
  onRemove,
}: {
  files: UploadedFileLike[]
  onRemove?: (index: number) => void
}): JSX.Element {
  const items = files.map((f: UploadedFileLike, i: number) => (
    <div key={f.fileName} className="w-full border-b border-[color:var(--line)] last:border-0">
      <div className="flex items-center justify-between px-4 py-3">
        <p className="truncate text-sm font-medium text-[color:var(--text-primary)]">
          {f.fileName}
        </p>
        <div className="flex items-center">
          <TypeBadge type={f.type} />
          {onRemove && (
            <button
              onClick={() => onRemove?.(i)}
              className="pl-3 pr-1 text-[color:var(--text-tertiary)] transition hover:text-[color:var(--text-primary)] focus:outline-none"
            >
              x
            </button>
          )}
        </div>
      </div>
    </div>
  ))

  return <div className="finity-subpanel w-full overflow-hidden">{items}</div>
}
