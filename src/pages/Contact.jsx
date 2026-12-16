
import { useEffect, useRef, useState } from 'react'
function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const progressTimerRef = useRef(null)
  const resetTimerRef = useRef(null)

  useEffect(() => () => {
    window.clearTimeout(progressTimerRef.current)
    window.clearTimeout(resetTimerRef.current)
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    window.clearTimeout(progressTimerRef.current)
    window.clearTimeout(resetTimerRef.current)

    setSending(true)
    setSubmitted(false)
    setStatus('')

    const formData = Object.fromEntries(new FormData(formRef.current))
    formRef.current.reset()

    progressTimerRef.current = window.setTimeout(() => {
      setSending(false)
      setSubmitted(true)
      setStatus('Üzenet sikeresen elküldve!')

      resetTimerRef.current = window.setTimeout(() => {
        setSubmitted(false)
        setStatus('')
      }, 2500)
    }, 2500)

    fetch('https://formsubmit.co/ajax/iberpaker.eszti.99@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Form submission failed: ${response.status}`)
        }
      })
      .catch((error) => {
        console.error(error)
      })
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
              name="Megrendelő neve"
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
              name="Megrendelő email címe"
              type="email"
              placeholder="email@pelda.com"
              autoComplete="email"
              pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
              title="Adj meg egy érvényes email címet, például email@pelda.com."
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="phone">Telefonszám:</label>
            <input
              id="phone"
              name="Megrendelő telefonszáma"
              type="tel"
              placeholder="+36 70 123 4567"
              autoComplete="tel"
              pattern="\+?[0-9](?:[\s().-]*[0-9]){6,14}"
              title="7–15 számjegyű telefonszámot adj meg. Szóköz, kötőjel és zárójel használható."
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
              name="Elképzelés"
              rows="6"
              placeholder="Itt vázolhatod fel, hogy milyen videót/fotót álmodtál meg, mik az elképzeléseid. Minél több információ, annál jobb!"
              required
            />
          </div>

          <p>A válasszal hamar jelentkezni fogok, részletes igényleírás mellett akár már közvetlen ajánlattal is.</p>

          <button
            type="submit"
            className={
              submitted
                ? 'contact-submit-sent'
                : sending
                  ? 'contact-submit-sending'
                  : undefined
            }
          >
            {submitted ? 'Elküldve!' : sending ? 'Küldés...' : 'Ajánlatkérés elküldése'}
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