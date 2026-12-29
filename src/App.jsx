import { useEffect, useState } from 'react'
import './index.css'

import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import References from './pages/References'
import Contact from './pages/Contact'
import Footer from './pages/Footer'

function App() {
  return(
    <BrowserRouter>
      <Website />
    </BrowserRouter>
  )
}

function Website() {
  const location = useLocation()
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const updateVisibility = () => {
      setShowBackToTop(window.scrollY > 400)
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })

    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <div className="website">

      <header
        className={`header ${location.pathname === '/' ? '' : 'page-header'}${mobileMenuOpen ? ' mobile-menu-open' : ''}`}
      >
        <button
          className="menu-toggle"
          type="button"
          aria-label={mobileMenuOpen ? 'Menü bezárása' : 'Menü megnyitása'}
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          className="header-nav"
          id="primary-navigation"
          aria-label="Fő navigáció"
        >
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>Kezdőlap</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)}>Rólam</Link>
          <Link to="/references" onClick={() => setMobileMenuOpen(false)}>Munkáim</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Kapcsolat</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/references" element={<References />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

      {showBackToTop && (
        <button
          className="back-to-top"
          type="button"
          aria-label="Vissza az oldal tetejére"
          onClick={scrollToTop}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
        </button>
      )}
    </div>
  )
}
export default App