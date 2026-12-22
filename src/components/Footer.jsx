import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react'
import { company, nav } from '../data/content'
import Social from './Social'
import { Reveal, SplitText, Eyebrow } from './Motion'

export default function Footer() {
  const quick = nav

  return (
    <footer className="footer">
      <div className="footer__cta-band">
        <div className="container footer__cta">
          <div className="footer__cta-inner">
            <div>
              <Eyebrow>Start a project</Eyebrow>
              <SplitText className="h2 footer__big" lines={['Let\u2019s engineer', ['your next part.', 'accent']]} />
            </div>
            <Reveal delay={0.15}>
              <Link to="/contact" className="btn btn--light">
                Contact Us <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="container footer__cols">
        <div className="footer__brand">
          <img src="/assets/misc/logo-white.png" alt={`${company.name} logo`} width="96" height="46" />
          <strong>{company.name}</strong>
          <span>{company.short}</span>
          <p>&ldquo;{company.motto}&rdquo;</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <div className="footer__links">
            {quick.map((n) => (
              <Link key={n.to} to={n.to}>{n.label}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4>Contact Info</h4>
          <ul className="footer__contact">
            <li><MapPin size={16} /><span>{company.address}</span></li>
            <li><Phone size={16} /><a href={company.phoneHref}>{company.phone}</a></li>
            <li><Mail size={16} /><a href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
        </div>
        <div>
          <h4>Follow Us</h4>
          <Social />
        </div>
      </div>

      <div className="container footer__bottom">
        <span>&copy; {new Date().getFullYear()} {company.legal} All rights reserved.</span>
        <span>Vasai East, Maharashtra, India</span>
      </div>

    </footer>
  )
}
