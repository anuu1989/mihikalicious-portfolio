import { useEffect, useRef, useState } from 'react'
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'
import site from '../data/site'
import { instagramUrl } from '../data/derived'
import { trackFormSubmit, trackExternalLink } from '../hooks/useAnalytics'
import './Contact.css'

const { email, instagram, location, web3formsKey } = site.contact

const Contact = ({ enquiry }) => {
  const messageRef = useRef(null)
  const prefillRef = useRef('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Start the message for the service picked in the rate card, without overwriting typed text
  useEffect(() => {
    if (!enquiry) return
    const previous = prefillRef.current
    const prefill = `Hi ${site.contactName}, I'd like to talk about: ${enquiry.service}.\n\n`
    prefillRef.current = prefill
    setFormData((data) =>
      data.message === '' || data.message === previous ? { ...data, message: prefill } : data
    )
    document.getElementById('contact').scrollIntoView()
    messageRef.current.focus({ preventScroll: true })
  }, [enquiry])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New message from ${formData.name} - ${site.name} Portfolio`,
          from_name: `${site.name} Portfolio`,
          to_email: email
        })
      })

      const result = await response.json()

      if (result.success) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! I\'ll get back to you soon.'
        })
        setFormData({ name: '', email: '', message: '' })
        trackFormSubmit('contact_form', true)
      } else {
        throw new Error('Form submission failed')
      }
    } catch {
      setStatus({
        type: 'error',
        message: `Your message was not sent. Please try again, or email ${email}.`
      })
      trackFormSubmit('contact_form', false)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInstagramClick = () => {
    trackExternalLink(instagramUrl, 'Instagram Link - Contact')
  }

  return (
    <section id="contact" className="contact section">
      <div className="wrap contact-grid">
        <div>
          <h2 className="section-title">Let's work together</h2>
          <dl className="contact-info">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${email}`}>{email}</a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleInstagramClick}
                >
                  @{instagram}
                </a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{location}</dd>
            </div>
          </dl>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <label htmlFor="contact-email">Your email</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <label htmlFor="contact-message">Your message</label>
          <textarea
            id="contact-message"
            ref={messageRef}
            name="message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />

          <div role="status">
            {status.message && (
              <p className={`form-status form-status--${status.type}`}>
                {status.type === 'success' ? (
                  <FaCheckCircle aria-hidden="true" />
                ) : (
                  <FaExclamationCircle aria-hidden="true" />
                )}
                {status.message}
              </p>
            )}
          </div>

          <button type="submit" className="button" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
