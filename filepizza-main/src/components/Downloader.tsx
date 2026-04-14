'use client'

import React, { JSX, useState, useCallback, useEffect } from 'react'
import { useDownloader } from '../hooks/useDownloader'
import PasswordField from './PasswordField'
import UnlockButton from './UnlockButton'
import Loading from './Loading'
import UploadFileList from './UploadFileList'
import DownloadButton from './DownloadButton'
import StopButton from './StopButton'
import ProgressBar from './ProgressBar'
import TitleText from './TitleText'
import SubtitleText from './SubtitleText'
import ReturnHome from './ReturnHome'
import { pluralize } from '../utils/pluralize'
import { ErrorMessage } from './ErrorMessage'

interface FileInfo {
  fileName: string
  size: number
  type: string
}

export function ConnectingToUploader({
  showTroubleshootingAfter = 3000,
}: {
  showTroubleshootingAfter?: number
}): JSX.Element {
  const [showTroubleshooting, setShowTroubleshooting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTroubleshooting(true)
    }, showTroubleshootingAfter)
    return () => clearTimeout(timer)
  }, [showTroubleshootingAfter])

  if (!showTroubleshooting) {
    return <Loading text="Connecting to sender..." />
  }

  return (
    <>
      <Loading text="Connecting to sender..." />

      <div className="finity-subpanel max-w-xl p-6 sm:p-8">
        <h2 className="mb-4 text-xl font-semibold tracking-[-0.03em] text-[color:var(--text-primary)]">
          Having trouble connecting?
        </h2>

        <div className="space-y-4 text-[color:var(--text-secondary)]">
          <p>
            File Finity uses direct peer-to-peer connections, but sometimes the
            connection can get stuck. Here are a few common reasons:
          </p>

          <ul className="list-none space-y-3">
            <li className="rounded-2xl border border-[color:var(--line)] bg-white/35 px-4 py-3 dark:bg-slate-900/35">
              The sender may have closed their browser, lost connectivity, or
              stopped the share session.
            </li>
            <li className="rounded-2xl border border-[color:var(--line)] bg-white/35 px-4 py-3 dark:bg-slate-900/35">
              Your network may have strict firewall or NAT rules that interrupt
              peer-to-peer connections.
            </li>
            <li className="rounded-2xl border border-[color:var(--line)] bg-white/35 px-4 py-3 dark:bg-slate-900/35">
              Some corporate or school networks block direct browser transfer
              traffic.
            </li>
          </ul>
        </div>
      </div>
      <ReturnHome />
    </>
  )
}

export function DownloadComplete({
  filesInfo,
  bytesDownloaded,
  totalSize,
}: {
  filesInfo: FileInfo[]
  bytesDownloaded: number
  totalSize: number
}): JSX.Element {
  return (
    <>
      <TitleText>Files received successfully.</TitleText>
      <SubtitleText>
        {pluralize(filesInfo.length, 'file', 'files')} arrived from the sender.
      </SubtitleText>
      <div className="flex w-full flex-col space-y-5">
        <UploadFileList files={filesInfo} />
        <div className="w-full">
          <ProgressBar value={bytesDownloaded} max={totalSize} />
        </div>
        <ReturnHome />
      </div>
    </>
  )
}

export function DownloadInProgress({
  filesInfo,
  bytesDownloaded,
  totalSize,
  onStop,
}: {
  filesInfo: FileInfo[]
  bytesDownloaded: number
  totalSize: number
  onStop: () => void
}): JSX.Element {
  return (
    <>
      <TitleText>
        Receiving {pluralize(filesInfo.length, 'file', 'files')}.
      </TitleText>
      <SubtitleText>Keep this tab open until the transfer finishes.</SubtitleText>
      <div className="flex w-full flex-col space-y-5">
        <UploadFileList files={filesInfo} />
        <div className="w-full">
          <ProgressBar value={bytesDownloaded} max={totalSize} />
        </div>
        <div className="flex w-full justify-center">
          <StopButton onClick={onStop} isDownloading />
        </div>
      </div>
    </>
  )
}

export function ReadyToDownload({
  filesInfo,
  onStart,
}: {
  filesInfo: FileInfo[]
  onStart: () => void
}): JSX.Element {
  return (
    <>
      <TitleText>
        {pluralize(filesInfo.length, 'file', 'files')} ready to receive.
      </TitleText>
      <SubtitleText>
        Start the transfer when you are ready to download.
      </SubtitleText>
      <div className="flex w-full flex-col space-y-5">
        <UploadFileList files={filesInfo} />
        <DownloadButton onClick={onStart} />
      </div>
    </>
  )
}

export function PasswordEntry({
  onSubmit,
  errorMessage,
}: {
  onSubmit: (password: string) => void
  errorMessage: string | null
}): JSX.Element {
  const [password, setPassword] = useState('')
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      onSubmit(password)
    },
    [onSubmit, password],
  )

  return (
    <>
      <TitleText>This transfer is protected.</TitleText>
      <SubtitleText>Enter the password shared by the sender.</SubtitleText>
      <div className="flex w-full flex-col space-y-5">
        <form action="#" method="post" onSubmit={handleSubmit} className="w-full">
          <div className="flex w-full flex-col space-y-5">
            <PasswordField
              value={password}
              onChange={setPassword}
              isRequired
              isInvalid={Boolean(errorMessage)}
            />
            <UnlockButton />
          </div>
        </form>
      </div>
      {errorMessage && <ErrorMessage message={errorMessage} />}
    </>
  )
}

export default function Downloader({
  uploaderPeerID,
}: {
  uploaderPeerID: string
}): JSX.Element {
  const {
    filesInfo,
    isConnected,
    isPasswordRequired,
    isDownloading,
    isDone,
    errorMessage,
    submitPassword,
    startDownload,
    stopDownload,
    totalSize,
    bytesDownloaded,
  } = useDownloader(uploaderPeerID)

  if (isDone && filesInfo) {
    return (
      <DownloadComplete
        filesInfo={filesInfo}
        bytesDownloaded={bytesDownloaded}
        totalSize={totalSize}
      />
    )
  }

  if (isPasswordRequired) {
    return (
      <PasswordEntry errorMessage={errorMessage} onSubmit={submitPassword} />
    )
  }

  if (errorMessage) {
    return (
      <>
        <ErrorMessage message={errorMessage} />
        <ReturnHome />
      </>
    )
  }

  if (isDownloading && filesInfo) {
    return (
      <DownloadInProgress
        filesInfo={filesInfo}
        bytesDownloaded={bytesDownloaded}
        totalSize={totalSize}
        onStop={stopDownload}
      />
    )
  }

  if (filesInfo) {
    return <ReadyToDownload filesInfo={filesInfo} onStart={startDownload} />
  }

  if (!isConnected) {
    return <ConnectingToUploader />
  }

  return <Loading text="Something went wrong while preparing the transfer." />
}
