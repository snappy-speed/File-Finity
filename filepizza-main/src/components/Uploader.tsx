'use client'

import React, { JSX, useCallback, useEffect } from 'react'
import { UploadedFile, UploaderConnectionStatus } from '../types'
import { useWebRTCPeer } from './WebRTCProvider'
import QRCode from 'react-qr-code'
import Loading from './Loading'
import StopButton from './StopButton'
import { useUploaderChannel } from '../hooks/useUploaderChannel'
import { useUploaderConnections } from '../hooks/useUploaderConnections'
import { CopyableInput } from './CopyableInput'
import { ConnectionListItem } from './ConnectionListItem'
import { ErrorMessage } from './ErrorMessage'
import { setRotating } from '../hooks/useRotatingSpinner'

const QR_CODE_SIZE = 128

export default function Uploader({
  files,
  password,
  onStop,
}: {
  files: UploadedFile[]
  password: string
  onStop: () => void
}): JSX.Element {
  const { peer, stop } = useWebRTCPeer()
  const { isLoading, error, longSlug, shortSlug, longURL, shortURL } =
    useUploaderChannel(peer.id)
  const connections = useUploaderConnections(peer, files, password)

  const handleStop = useCallback(() => {
    stop()
    onStop()
  }, [stop, onStop])

  const activeDownloaders = connections.filter(
    (conn) => conn.status === UploaderConnectionStatus.Uploading,
  ).length

  useEffect(() => {
    setRotating(activeDownloaders > 0)
  }, [activeDownloaders])

  if (isLoading || !longSlug || !shortSlug) {
    return <Loading text="Creating channel..." />
  }

  if (error) {
    return <ErrorMessage message={error.message} />
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
      <div className="finity-subpanel flex flex-col items-center justify-center gap-4 p-5 text-center">
        <div className="rounded-[1.5rem] bg-white p-3 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
          <QRCode value={shortURL ?? ''} size={QR_CODE_SIZE} />
        </div>
        <div>
          <p className="mb-1 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--text-tertiary)]">
            Open on another device
          </p>
          <p className="text-sm leading-6 text-[color:var(--text-secondary)]">
            Scan the QR code or copy one of the links to start the download.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="finity-subpanel flex flex-col gap-3 p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--text-tertiary)]">
            Share links
          </p>
          <CopyableInput label="Full link" value={longURL ?? ''} />
          <CopyableInput label="Quick link" value={shortURL ?? ''} />
        </div>

        <div className="finity-subpanel w-full p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-[-0.03em] text-[color:var(--text-primary)]">
                Live activity
              </h2>
              <p className="text-sm text-[color:var(--text-secondary)]">
                {activeDownloaders} active / {connections.length} total
              </p>
            </div>
            <div className="shrink-0">
              <StopButton onClick={handleStop} />
            </div>
          </div>
          {connections.length === 0 ? (
            <p className="text-sm leading-6 text-[color:var(--text-secondary)]">
              Waiting for a receiver to open the link.
            </p>
          ) : (
            connections.map((conn, i) => (
              <ConnectionListItem key={i} conn={conn} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
