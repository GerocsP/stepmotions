import { useLocation } from 'react-router-dom'

function Footer() {
  const { pathname } = useLocation()

  return (
    <footer className="footerPage">
      {pathname !== '/' && pathname !== '/contact' && (
        <address className="footer-contacts">
          <a href="tel:+36203368062">+36 (20) 336 8062</a>
          <a href="mailto:petergerocs@stepmotions.hu">
            petergerocs@stepmotions.hu
          </a>
        </address>
      )}
      <p className="footer-text">
        &copy; Created by Iberpaker Eszter, Budapest 2026. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer