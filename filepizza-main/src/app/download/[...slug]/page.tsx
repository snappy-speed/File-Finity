import { JSX } from 'react'
import { notFound } from 'next/navigation'
import { getOrCreateChannelRepo } from '../../../channel'
import Downloader from '../../../components/Downloader'
import PageShell from '../../../components/PageShell'
import ReportTermsViolationButton from '../../../components/ReportTermsViolationButton'
import WebRTCPeerProvider from '../../../components/WebRTCProvider'

const normalizeSlug = (rawSlug: string | string[]): string => {
  if (typeof rawSlug === 'string') {
    return rawSlug
  }

  return rawSlug.join('/')
}

export default async function DownloadPage({
  params,
}: {
  params: Promise<{ slug: string[] }>
}): Promise<JSX.Element> {
  const { slug: slugRaw } = await params
  const slug = normalizeSlug(slugRaw)
  const channel = await getOrCreateChannelRepo().fetchChannel(slug)

  if (!channel) {
    notFound()
  }

  return (
    <PageShell direction="down" maxWidthClassName="max-w-4xl">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="status-pill">Receive session</div>
      </div>
      <div className="mt-6 flex flex-col gap-5">
        <div className="finity-subpanel p-5 sm:p-6">
          <WebRTCPeerProvider>
            <Downloader uploaderPeerID={channel.uploaderPeerID} />
            <div className="mt-6">
              <ReportTermsViolationButton
                uploaderPeerID={channel.uploaderPeerID}
                slug={slug}
              />
            </div>
          </WebRTCPeerProvider>
        </div>
      </div>
    </PageShell>
  )
}
