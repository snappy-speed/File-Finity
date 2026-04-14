import React, { JSX } from 'react'
import useClipboard from '../hooks/useClipboard'
import InputLabel from './InputLabel'

export function CopyableInput({
  label,
  value,
}: {
  label: string
  value: string
}): JSX.Element {
  const { hasCopied, onCopy } = useClipboard(value)

  return (
    <div className="flex flex-col w-full">
      <InputLabel>{label}</InputLabel>
      <div className="flex w-full overflow-hidden rounded-2xl border border-[color:var(--line)] bg-white/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:bg-slate-900/40">
        <input
          id={`copyable-input-${label.toLowerCase().replace(/\s+/g, '-')}`}
          className="grow bg-transparent px-4 py-3 text-sm text-[color:var(--text-primary)] outline-none"
          value={value}
          readOnly
        />
        <button
          className="border-l border-[color:var(--line)] px-4 py-3 text-sm font-semibold text-[color:var(--text-primary)] transition hover:bg-white/40 dark:hover:bg-slate-800/50"
          onClick={onCopy}
        >
          {hasCopied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}
