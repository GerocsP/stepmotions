
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSending(true)
    setStatus('')

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )

      setStatus('Üzenet sikeresen elküldve!')
      formRef.current.reset()
    } catch (error) {
      console.error(error)
      setStatus('Az üzenet elküldése sikertelen volt, kérlek próbáld újra.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="contact-page">
      <h1>Dolgozzunk együtt!</h1>
      <h2 className="contact-intro">Írj nekem az alábbi űrlap segítségével, vagy keress bátran az elérhetőségeim valamelyikén.</h2>

      <div className="contact-layout">
        <form
          ref={formRef}
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <div className="form-field">
            <label htmlFor="from_name">Név: *</label>
            <input
              id="from_name"
              name="from_name"
              type="text"
              placeholder="Gerőcs Péter"
              autoComplete="name"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="reply_to">Email cím: *</label>
            <input
              id="reply_to"
              name="reply_to"
              type="email"
              placeholder="email@pelda.com"
              autoComplete="email"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="phone">Telefonszám:</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+36 70 123 4567"
              autoComplete="tel"
            />
          </div>

          <fieldset className="form-field service-field">
            <legend>Melyik szolgáltatást vennéd igénybe?</legend>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="service"
                  value="Videó"
                  required
                />
                Videó
              </label>

              <label className="radio-option">
                <input type="radio" name="service" value="Fotó" />
                Fotó
              </label>

              <label className="radio-option">
                <input type="radio" name="service" value="Mindkettő" />
                Mindkettő
              </label>
            </div>
          </fieldset>

          <div className="form-field">
            <label htmlFor="message">Elképzelés: *</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="Itt vázolhatod fel, hogy milyen videót/fotót álmodtál meg, mik az elképzeléseid. Minél több információ, annál jobb!"
              required
            />
          </div>

          <p>A válasszal hamar jelentkezni fogok, részletes igényleírás mellett akár már közvetlen ajánlattal is.</p>

          <button type="submit" disabled={sending}>
            {sending ? 'Sending...' : 'Ajánlatkérés elküldése'}
          </button>

          {status && <p className="form-status" role="status">{status}</p>}
        </form>

        <aside className="contact-details">
          <h2>További elérhetőségeim</h2>
          <p>Vedd fel velem a kapcsolatot közvetlenül is:</p>
          <ul>
            <li>
              <span>Telefon</span>
              <a href="tel:+36203368062">+36 (20) 336 8062</a>
            </li>
            <li>
              <span>Email</span>
              <a href="mailto:petergerocs@stepmotions.hu">petergerocs@stepmotions.hu</a>
            </li>
            <li>
              <span>Facebook</span>
              <a href="https://www.facebook.com/stepmotions">facebook.com/stepmotions</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href="https://www.linkedin.com/in/petergerocs">linkedin.com/in/petergerocs</a>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  )
}

export default Contact