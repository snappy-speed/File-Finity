import React, { JSX } from 'react'
import { UploaderConnection, UploaderConnectionStatus } from '../types'
import ProgressBar from './ProgressBar'

export function ConnectionListItem({
  conn,
}: {
  conn: UploaderConnection
}): JSX.Element {
  const getStatusColor = (status: UploaderConnectionStatus) => {
    switch (status) {
      case UploaderConnectionStatus.Uploading:
        return 'bg-blue-500/12 text-blue-700 dark:text-blue-200'
      case UploaderConnectionStatus.Paused:
        return 'bg-amber-500/12 text-amber-700 dark:text-amber-200'
      case UploaderConnectionStatus.Done:
        return 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-200'
      case UploaderConnectionStatus.Closed:
        return 'bg-rose-500/12 text-rose-700 dark:text-rose-200'
      case UploaderConnectionStatus.InvalidPassword:
        return 'bg-rose-500/12 text-rose-700 dark:text-rose-200'
      default:
        return 'bg-slate-500/12 text-slate-700 dark:text-slate-200'
    }
  }

  return (
    <div className="finity-subpanel mt-4 w-full px-4 py-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-[color:var(--text-primary)]">
            {conn.browserName && conn.browserVersion ? (
              <>
                {conn.browserName}{' '}
                <span className="text-[color:var(--text-tertiary)]">
                  v{conn.browserVersion}
                </span>
              </>
            ) : (
              'Downloader'
            )}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${getStatusColor(
              conn.status,
            )}`}
          >
            {conn.status.replace(/_/g, ' ')}
          </span>
        </div>

        <div className="text-right text-sm text-[color:var(--text-secondary)]">
          <div>
            Completed: {conn.completedFiles} / {conn.totalFiles} files
          </div>
          {conn.uploadingFileName &&
            conn.status === UploaderConnectionStatus.Uploading && (
              <div>
                Current file: {Math.round(conn.currentFileProgress * 100)}%
              </div>
            )}
        </div>
      </div>
      <ProgressBar
        value={
          conn.completedFiles === conn.totalFiles
            ? 1
            : (conn.completedFiles + conn.currentFileProgress) / conn.totalFiles
        }
        max={1}
      />
    </div>
  )
}
