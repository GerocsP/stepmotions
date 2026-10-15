
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
//import './Contact.css'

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

      <p>TODO: emailjs megcsinálni</p>
      <p>Írj nekem az alábbi sablon segítségével, vagy keress bátran a lenti elérhetőeégeim valamelyikén.</p>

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
            placeholder="Your name"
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
            placeholder="you@example.com"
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

        
        <div className="form-field">
          <label>Melyik szolgáltatást vennéd igénybe?</label>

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
              <input
                type="radio"
                name="service"
                value="Fotó"
              />
              Fotó
            </label>

            <label className="radio-option">
              <input
                type="radio"
                name="service"
                value="Mindkettő"
              />
              Mindkettő
            </label>
          </div>
        </div>


        <div className="form-field">
          <label htmlFor="message">Elképzelés *</label>
          <textarea
            id="message"
            name="message"
            rows="6"
            placeholder="Itt vázolhatod fel, hogy milyen videót/fotót álmodtál meg, mik az elképzeléseid. Minél több információ, annál jobb!"
            required
          />
        </div>

        <button type="submit" disabled={sending}>
          {sending ? 'Sending...' : 'Ajánlatkérés elküldése'}
        </button>

        {status && <p role="status">{status}</p>}
      </form>

      <p>További elérhetősegeim:</p>
      <p>Telefon: +36 70 123 4567</p>
      <p>Email: you@example.com</p>
      <p>Facebook: https://facebook.com/yourpage</p>
      <p>Linkedin: https://linkedin.com/in/yourprofile</p>

    </section>
  )
}

export default Contact