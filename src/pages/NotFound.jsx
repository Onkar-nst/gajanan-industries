import PageIntro from '../components/PageIntro'
import { PillButton } from '../ui/Buttons'

export default function NotFound() {
  return (
    <PageIntro label="Error 404" title="Page not found.">
      <div style={{ padding: '0 var(--gutter) 10vw' }}>
        <p className="t-lead">The page you are looking for doesn’t exist or has moved.</p>
        <PillButton href="/">Back to Home</PillButton>
      </div>
    </PageIntro>
  )
}
