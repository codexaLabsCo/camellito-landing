import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Services from './components/Services.jsx'
import WhyCamellito from './components/WhyCamellito.jsx'
import ForProviders from './components/ForProviders.jsx'
import Reviews from './components/Reviews.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Services />
        <WhyCamellito />
        <ForProviders />
        <Reviews />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
