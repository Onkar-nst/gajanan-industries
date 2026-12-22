/**
 * Page photography. Product, team and logo images are the company's own (public/assets).
 * The rest, machines included for now, is free Unsplash stock (commercial use, no credit needed): swap one by changing its ID.
 */
const HOST = 'https://images.unsplash.com/photo-'
const unsplash = (id) => `${HOST}${id}?auto=format&fit=crop&q=75&w=1600`
export const unsplashId = (src) => src.startsWith(HOST)

export const images = {
  machines: [
    unsplash('1740209475472-aa7d280f7452'),
    unsplash('1713371398485-7bde1bde9def'),
    unsplash('1712850342263-24317669a5c4'),
  ],
  // Hero clips: free Pexels footage (videos 19791092 and 18883365), re-encoded without sound.
  heroClips: [
    { src: '/assets/hero/turning.mp4', poster: '/assets/hero/turning.jpg' },
    { src: '/assets/hero/milling.mp4', poster: '/assets/hero/milling.jpg' },
  ],
  hero: unsplash('1666618090858-fbcee636bd3e'),
  motto: [
    unsplash('1713371398485-7bde1bde9def'),
    unsplash('1769147339214-076740872485'),
    unsplash('1666634157070-6fd830fb5672'),
  ],
  about: unsplash('1727292486976-6fd4bc056761'),
  facilities: unsplash('1787039467622-ddec5c24320c'),
  introLarge: unsplash('1713371398484-cc4e4f6a262a'),
  introSmall: unsplash('1769147339214-076740872485'),
  mission: unsplash('1562052579-b30d05e1ec93'),
  capabilities: unsplash('1645754884761-6ada0d53807b'),
  clientele: unsplash('1548683726-203119be6a39'),
  awards: unsplash('1666634157070-6fd830fb5672'),
  products: unsplash('1723632670536-e3104577a19c'),
}
