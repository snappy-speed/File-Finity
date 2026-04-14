import { JSX } from 'react'
import PageShell from '../components/PageShell'
import ReturnHome from '../components/ReturnHome'
import TitleText from '../components/TitleText'
import SubtitleText from '../components/SubtitleText'

export const metadata = {
  title: 'File Finity - Transfer not found',
  description: 'This transfer is unavailable or has expired.',
}

export default async function NotFound(): Promise<JSX.Element> {
  return (
    <PageShell direction="down" maxWidthClassName="max-w-3xl">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="status-pill">Unavailable</div>
        <TitleText>This transfer could not be found.</TitleText>
        <SubtitleText>
          The link may have expired, the sender may have closed the session, or
          the transfer code may be incorrect.
        </SubtitleText>
        <ReturnHome />
      </div>
    </PageShell>
  )
}
