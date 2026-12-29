import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Reasons from './components/Reasons'
import About from './components/About'
import Gallery from './components/Gallery'
import Brands from './components/Brands'
import RateCard from './components/RateCard'
import Contact from './components/Contact'
import Footer from './components/Footer'
import site from './data/site'
import { sections } from './data/derived'
import { trackSectionView } from './hooks/useAnalytics'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [enquiry, setEnquiry] = useState(null)

  useEffect(() => {
    // A section is active while it crosses a thin band in the upper part of the screen
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting)
        if (entry) setActiveSection(entry.target.id)
      },
      { rootMargin: '-30% 0px -69% 0px' }
    )
    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    trackSectionView(activeSection)
  }, [activeSection])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar activeSection={activeSection} />
      <main id="main">
        <Hero />
        {site.brands.length > 0 && <Brands />}
        <Gallery />
        <Reasons />
        <About />
        {/* A new object each time, so choosing the same service twice still registers */}
        {site.rates.length > 0 && <RateCard onEnquire={(service) => setEnquiry({ service })} />}
        <Contact enquiry={enquiry} />
      </main>
      <Footer />
    </>
  )
}

export default App
