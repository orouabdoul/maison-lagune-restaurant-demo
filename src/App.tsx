import { MotionConfig } from 'motion/react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { OrderPanel } from './components/OrderPanel'
import { DemoBanner } from './components/DemoBanner'
import { Hero } from './sections/Hero'
import { Story } from './sections/Story'
import { Signatures } from './sections/Signatures'
import { Menu } from './sections/Menu'
import { Gallery } from './sections/Gallery'
import { Experience } from './sections/Experience'
import { Testimonials } from './sections/Testimonials'
import { Reservation } from './sections/Reservation'
import { Contact } from './sections/Contact'
import { useI18n } from './i18n'
import { lazy, Suspense } from 'react'

// Chargés à la demande : la page d'accueil reste légère
const ReviewPoster = lazy(() => import('./sections/ReviewPoster').then((m) => ({ default: m.ReviewPoster })))

/** ?print=avis → affiche imprimable avec QR code d'avis */
const printView = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('print') : null

/**
 * Ordre du parcours : séduire (Hero, Histoire, Spécialités) → rassurer (Carte, Galerie,
 * Expérience, Avis) → convertir (Réservation, Contact). Réordonnez librement les sections.
 */
export default function App() {
  const { t } = useI18n()
  if (printView === 'avis')
    return (
      <Suspense fallback={null}>
        <ReviewPoster />
      </Suspense>
    )
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-3 focus:text-ivory"
      >
        {t('Aller au contenu', 'Skip to content')}
      </a>
      <DemoBanner />
      <Navbar />
      <main id="contenu">
        <Hero />
        <Story />
        <Signatures />
        <Menu />
        <Gallery />
        <Experience />
        <Testimonials />
        <Reservation />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <OrderPanel />
    </MotionConfig>
  )
}
