'use client'

import React, {
  JSX,
  useCallback,
  useMemo,
  useState,
  useTransition,
} from 'react'
import { useRouter } from 'next/navigation'
import WebRTCPeerProvider from '../components/WebRTCProvider'
import DropZone from '../components/DropZone'
import UploadFileList from '../components/UploadFileList'
import Uploader from '../components/Uploader'
import PasswordField from '../components/PasswordField'
import StartButton from '../components/StartButton'
import { UploadedFile } from '../types'
import CancelButton from '../components/CancelButton'
import { getFileName } from '../fs'
import TitleText from '../components/TitleText'
import SubtitleText from '../components/SubtitleText'
import { pluralize } from '../utils/pluralize'
import TermsAcceptance from '../components/TermsAcceptance'
import AddFilesButton from '../components/AddFilesButton'
import PageShell from '../components/PageShell'

type HomeMode = 'send' | 'receive'

function normalizeReceiveInput(value: string): string | null {
  const trimmed = value.trim()
  if (!trimmed) return null

  try {
    const url = new URL(trimmed)
    const cleanedPath = url.pathname.replace(/^\/+|\/+$/g, '')
    if (!cleanedPath) return null
    return cleanedPath.startsWith('download/')
      ? cleanedPath.slice('download/'.length)
      : cleanedPath
  } catch {
    const cleanedValue = trimmed.replace(/^\/+|\/+$/g, '')
    if (!cleanedValue) return null
    return cleanedValue.startsWith('download/')
      ? cleanedValue.slice('download/'.length)
      : cleanedValue
  }
}

function toDownloadHref(slug: string): string {
  const encoded = slug
    .split('/')
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join('/')
  return `/download/${encoded}`
}

function PageWrapper({
  children,
  direction = 'up',
}: {
  children: React.ReactNode
  direction?: 'up' | 'down'
}): JSX.Element {
  return (
    <PageShell direction={direction} maxWidthClassName="max-w-5xl">
      {children}
    </PageShell>
  )
}

function FlowSwitcher({
  activeMode,
  onSelectMode,
}: {
  activeMode: HomeMode
  onSelectMode: (mode: HomeMode) => void
}): JSX.Element {
  return (
    <div className="segmented-control">
      <button
        type="button"
        onClick={() => onSelectMode('send')}
        className={`segment-option ${
          activeMode === 'send' ? 'segment-option--active' : ''
        }`}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 17.5V6M12 6L7.5 10.5M12 6L16.5 10.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Send
      </button>
      <button
        type="button"
        onClick={() => onSelectMode('receive')}
        className={`segment-option ${
          activeMode === 'receive' ? 'segment-option--active' : ''
        }`}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 6.5V18M12 18L7.5 13.5M12 18L16.5 13.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Receive
      </button>
    </div>
  )
}

function InitialState({
  mode,
  onModeChange,
  onDrop,
  receiveValue,
  receiveError,
  isNavigating,
  onChangeReceiveValue,
  onSubmitReceive,
}: {
  mode: HomeMode
  onModeChange: (mode: HomeMode) => void
  onDrop: (files: UploadedFile[]) => void
  receiveValue: string
  receiveError: string | null
  isNavigating: boolean
  onChangeReceiveValue: (value: string) => void
  onSubmitReceive: () => void
}): JSX.Element {
  return (
    <PageWrapper>
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="status-pill">Direct / Private / Live</div>
        <TitleText>Share files instantly from one browser to another.</TitleText>
        <SubtitleText>
          File Finity keeps transfers simple. Start a send session to create a
          link, or paste a link to receive files in one step.
        </SubtitleText>
        <FlowSwitcher activeMode={mode} onSelectMode={onModeChange} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="finity-subpanel p-4 sm:p-5">
          {mode === 'send' ? (
            <div className="flex flex-col gap-5">
              <DropZone onDrop={onDrop} />
              <TermsAcceptance />
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between gap-6 p-2">
              <div className="text-left">
                <h2 className="mb-2 text-2xl font-semibold tracking-[-0.04em] text-[color:var(--text-primary)]">
                  Receive with a link
                </h2>
                <p className="max-w-lg text-sm leading-6 text-[color:var(--text-secondary)]">
                  Paste the full File Finity link or just the transfer code.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <input
                  type="text"
                  value={receiveValue}
                  onChange={(event) => onChangeReceiveValue(event.target.value)}
                  placeholder="https://your-app/download/transfer-code"
                  className="field-input"
                />
                {receiveError ? (
                  <p className="text-sm text-red-600 dark:text-red-300">
                    {receiveError}
                  </p>
                ) : (
                  <p className="text-sm text-[color:var(--text-secondary)]">
                    Example: `wind-glass-forest-wave` or the full URL you were
                    sent.
                  </p>
                )}
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onSubmitReceive}
                    disabled={isNavigating}
                    className="button-primary"
                  >
                    {isNavigating ? 'Opening transfer...' : 'Open transfer'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onModeChange('send')}
                    className="button-secondary"
                  >
                    Switch to send
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div className="finity-subpanel p-5">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--text-tertiary)]">
              Why it feels fast
            </p>
            <p className="text-sm leading-6 text-[color:var(--text-secondary)]">
              Transfers move directly between browsers, so there is no wait for
              a server upload before sharing.
            </p>
          </div>
          <div className="finity-subpanel p-5">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--text-tertiary)]">
              Best results
            </p>
            <p className="text-sm leading-6 text-[color:var(--text-secondary)]">
              Keep the sender window open until the receiver finishes
              downloading every file.
            </p>
          </div>
          <div className="finity-subpanel p-5">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--text-tertiary)]">
              Optional privacy layer
            </p>
            <p className="text-sm leading-6 text-[color:var(--text-secondary)]">
              Add a password before creating the link if you want a receiver to
              unlock the transfer first.
            </p>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

function useUploaderFileListData(uploadedFiles: UploadedFile[]) {
  return useMemo(() => {
    return uploadedFiles.map((item) => ({
      fileName: getFileName(item),
      type: item.type,
    }))
  }, [uploadedFiles])
}

function ConfirmUploadState({
  uploadedFiles,
  password,
  onChangePassword,
  onCancel,
  onStart,
  onRemoveFile,
  onAddFiles,
}: {
  uploadedFiles: UploadedFile[]
  password: string
  onChangePassword: (pw: string) => void
  onCancel: () => void
  onStart: () => void
  onRemoveFile: (index: number) => void
  onAddFiles: (files: UploadedFile[]) => void
}): JSX.Element {
  const fileListData = useUploaderFileListData(uploadedFiles)
  return (
    <PageWrapper>
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="status-pill">Prepare transfer</div>
        <TitleText>
          Ready to send {pluralize(uploadedFiles.length, 'file', 'files')}?
        </TitleText>
        <SubtitleText>
          Review the files, optionally protect them with a password, and create
          a shareable link.
        </SubtitleText>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="finity-subpanel p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--text-tertiary)]">
              Files selected
            </p>
            <AddFilesButton onAdd={onAddFiles} />
          </div>
          <UploadFileList files={fileListData} onRemove={onRemoveFile} />
        </div>
        <div className="finity-subpanel flex flex-col gap-5 p-5">
          <PasswordField value={password} onChange={onChangePassword} />
          <div className="flex flex-wrap gap-3">
            <CancelButton onClick={onCancel} />
            <StartButton onClick={onStart} />
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

function UploadingState({
  uploadedFiles,
  password,
  onStop,
}: {
  uploadedFiles: UploadedFile[]
  password: string
  onStop: () => void
}): JSX.Element {
  const fileListData = useUploaderFileListData(uploadedFiles)
  return (
    <PageWrapper>
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="status-pill">Sharing live</div>
        <TitleText>
          Sharing {pluralize(uploadedFiles.length, 'file', 'files')} now.
        </TitleText>
        <SubtitleText>
          Keep this window open while your receiver downloads. File Finity does
          not store the files on a server.
        </SubtitleText>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="finity-subpanel p-5">
          <div className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--text-tertiary)]">
            Sending
          </div>
          <UploadFileList files={fileListData} />
        </div>
        <div className="finity-subpanel p-5">
          <WebRTCPeerProvider>
            <Uploader files={uploadedFiles} password={password} onStop={onStop} />
          </WebRTCPeerProvider>
        </div>
      </div>
    </PageWrapper>
  )
}

export default function UploadPage(): JSX.Element {
  const router = useRouter()
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [password, setPassword] = useState('')
  const [uploading, setUploading] = useState(false)
  const [mode, setMode] = useState<HomeMode>('send')
  const [receiveValue, setReceiveValue] = useState('')
  const [receiveError, setReceiveError] = useState<string | null>(null)
  const [isNavigating, startNavigation] = useTransition()

  const handleDrop = useCallback((files: UploadedFile[]): void => {
    setMode('send')
    setUploadedFiles(files)
  }, [])

  const handleChangePassword = useCallback((pw: string) => {
    setPassword(pw)
  }, [])

  const handleStart = useCallback(() => {
    setUploading(true)
  }, [])

  const handleStop = useCallback(() => {
    setUploading(false)
  }, [])

  const handleCancel = useCallback(() => {
    setUploadedFiles([])
    setUploading(false)
    setPassword('')
  }, [])

  const handleRemoveFile = useCallback((index: number) => {
    setUploadedFiles((fs) => fs.filter((_, i) => i !== index))
  }, [])

  const handleAddFiles = useCallback((files: UploadedFile[]) => {
    setUploadedFiles((fs) => [...fs, ...files])
  }, [])

  const handleSubmitReceive = useCallback(() => {
    const normalized = normalizeReceiveInput(receiveValue)
    if (!normalized) {
      setReceiveError('Paste a full File Finity link or transfer code.')
      return
    }

    setReceiveError(null)
    startNavigation(() => {
      router.push(toDownloadHref(normalized))
    })
  }, [receiveValue, router])

  if (!uploadedFiles.length) {
    return (
      <InitialState
        mode={mode}
        onModeChange={setMode}
        onDrop={handleDrop}
        receiveValue={receiveValue}
        receiveError={receiveError}
        isNavigating={isNavigating}
        onChangeReceiveValue={setReceiveValue}
        onSubmitReceive={handleSubmitReceive}
      />
    )
  }

  if (!uploading) {
    return (
      <ConfirmUploadState
        uploadedFiles={uploadedFiles}
        password={password}
        onChangePassword={handleChangePassword}
        onCancel={handleCancel}
        onStart={handleStart}
        onRemoveFile={handleRemoveFile}
        onAddFiles={handleAddFiles}
      />
    )
  }

  return (
    <UploadingState
      uploadedFiles={uploadedFiles}
      password={password}
      onStop={handleStop}
    />
  )
}
