import { MotionConfig } from 'framer-motion'
import { useRef } from 'react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { fullAddress, site } from './config/site'
import { photoUrl, photos } from './data/images'
import { useScrollMotion } from './lib/motion'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Introduction } from './sections/Introduction'
import { Journal } from './sections/Journal'
import { Menu } from './sections/Menu'
import { Space } from './sections/Space'
import { Visit } from './sections/Visit'

/** LocalBusiness structured data, generated from the (demonstration) site config. */
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CafeOrCoffeeShop',
  name: site.name,
  slogan: site.tagline,
  description: `${site.description} (Fictional portfolio concept — demonstration data.)`,
  image: photoUrl(photos.hero, 1200),
  servesCuisine: 'Specialty coffee',
  priceRange: 'Rp27.000 – Rp32.000',
  telephone: site.phone.tel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
  },
  hasMap: site.mapsUrl,
  openingHoursSpecification: site.hours.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  })),
  sameAs: [site.instagram.url],
  location: fullAddress,
}

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  useScrollMotion(root)
  return (
    <MotionConfig reducedMotion="user">
      <div ref={root}>
      <a href="#main" className="sr-only z-50 bg-forest px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Langsung ke konten
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Menu />
        <Space />
        <Introduction />
        <Journal />
        <Visit />
        <Contact />
      </main>
      <Footer />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </MotionConfig>
  )
}
