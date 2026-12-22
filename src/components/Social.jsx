import { company } from '../data/content'

const paths = {
  Facebook: 'M14 8.5V6.6c0-.8.5-1.1 1-1.1h2.4V2h-3.3C10.8 2 10 4.4 10 6v2.5H7.6V12H10v10h4V12h3l.4-3.5H14z',
  LinkedIn: 'M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6V21h-4v-5c0-1.2-.02-2.75-1.67-2.75-1.68 0-1.94 1.3-1.94 2.66V21h-4V9.75z',
  Twitter: 'M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3zm-1.08 16.2h1.7L7.4 4.73H5.58l11.09 14.47z',
  Instagram: 'M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 7.1a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.1-9.45a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z',
}

export default function Social() {
  const links = [
    ['Facebook', company.social.facebook],
    ['LinkedIn', company.social.linkedin],
    ['Twitter', company.social.twitter],
    ['Instagram', company.social.instagram],
  ]
  return (
    <div className="socials">
      {links.map(([name, href]) => (
        <a key={name} href={href} aria-label={name} target="_blank" rel="noreferrer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={paths[name]} />
          </svg>
        </a>
      ))}
    </div>
  )
}
