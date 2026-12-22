import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container" style={{ display: 'grid', gap: 24, justifyItems: 'center' }}>
        <span className="eyebrow">Error 404</span>
        <h1 className="h1">Page not found.</h1>
        <p className="lead">The page you are looking for doesn&rsquo;t exist or has moved.</p>
        <Link to="/" className="btn">Back to Home <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  )
}
