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

  return (
    <div className="website">

      <header className={`header ${location.pathname === '/' ? '' : 'page-header'}`}>
        <Link to="/">Kezdőlap</Link>
        <Link to="/about">Rólam</Link>
        <Link to="/references">Munkáim</Link>
        <Link to="/contact">Kapcsolat</Link>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/references" element={<References />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

    </div>
  )
}
export default App