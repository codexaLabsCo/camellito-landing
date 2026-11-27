import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { RouterProvider, useRouter } from './context/RouterContext.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import TrustStrip from './components/TrustStrip.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Services from './components/Services.jsx'
import WhyCamellito from './components/WhyCamellito.jsx'
import ForProviders from './components/ForProviders.jsx'
import Reviews from './components/Reviews.jsx'
import Faq from './components/Faq.jsx'
import DownloadBanner from './components/DownloadBanner.jsx'
import Footer from './components/Footer.jsx'
import { EASE } from './components/Motion.jsx'
import TermsPage from './pages/TermsPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

function HomeView() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <HowItWorks />
      <Services />
      <WhyCamellito />
      <ForProviders />
      <Reviews />
      <Faq />
      <DownloadBanner />
    </>
  )
}

function PageContent() {
  const { route } = useRouter()

  return (
    <>
      <Nav />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            {route === '/terms' && <TermsPage />}
            {route === '/privacy' && <PrivacyPage />}
            {route === '/contact' && <ContactPage />}
            {route === '/' && <HomeView />}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <RouterProvider>
          <PageContent />
        </RouterProvider>
      </LanguageProvider>
    </MotionConfig>
  )
}
