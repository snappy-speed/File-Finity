import { JSX } from 'react'
import PageShell from '../../components/PageShell'
import ReturnHome from '../../components/ReturnHome'
import TitleText from '../../components/TitleText'
import SubtitleText from '../../components/SubtitleText'

export default function ReportedPage(): JSX.Element {
  return (
    <PageShell direction="down" maxWidthClassName="max-w-3xl">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="status-pill">Transfer halted</div>
        <TitleText>This transfer is no longer available.</TitleText>
        <SubtitleText>
          A report was submitted for this session, so new downloads have been
          disabled while it is reviewed.
        </SubtitleText>
        <div className="finity-subpanel max-w-xl p-6 text-left">
          <h3 className="mb-3 text-lg font-semibold tracking-[-0.03em] text-[color:var(--text-primary)]">
            What this means
          </h3>
          <p className="text-sm leading-6 text-[color:var(--text-secondary)]">
            If you believe this was a mistake, create a new transfer and share a
            fresh link with the intended recipient.
          </p>
        </div>
        <ReturnHome />
      </div>
    </PageShell>
  )
}
