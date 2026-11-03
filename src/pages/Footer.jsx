import { useLocation } from 'react-router-dom'

function Footer() {
  const { pathname } = useLocation()
  const showContacts = pathname !== '/' && pathname !== '/contact'

  return (
    <footer className="footerPage">
      {showContacts && (
        <div className="footer-contact-group">
          <p className="footer-contact-intro">
            Keress bátran az alábbi elérhetőségeimen:
          </p>
          <address className="footer-contacts">
            <a href="tel:+36203368062">+36 (20) 336 8062</a>
            <a href="mailto:petergerocs@stepmotions.hu">
              petergerocs@stepmotions.hu
            </a>
          </address>
        </div>
      )}
      <p className="footer-text">
        Készítette <a className="referencesLink" href="https://www.iberpakereszter.com" target="_blank" rel="noopener noreferrer"><strong>Iberpaker Eszter</strong></a>, Budapest 2026.
      </p>
    </footer>
  )
}

export default Footer