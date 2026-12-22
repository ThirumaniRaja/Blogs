import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { buildWhatsAppUrl } from '@/utils/whatsappOrder'
import { shopInfo } from './chaatCorner.data'
import styles from './Contact.module.scss'

interface ContactFormState {
  name: string
  mobile: string
  email: string
  message: string
}

interface FranchiseFormState extends ContactFormState {
  city: string
}

const MOBILE_PATTERN = /^[0-9]{10}$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateCommonFields(state: ContactFormState): string | null {
  if (!state.name.trim()) return 'Please enter your name.'
  if (!MOBILE_PATTERN.test(state.mobile.trim())) return 'Please enter a valid 10-digit mobile number.'
  if (!EMAIL_PATTERN.test(state.email.trim())) return 'Please enter a valid email address.'
  if (!state.message.trim()) return 'Please enter a message.'
  return null
}

export function Contact() {
  const [contactForm, setContactForm] = useState<ContactFormState>({
    name: '',
    mobile: '',
    email: '',
    message: '',
  })
  const [contactError, setContactError] = useState<string | null>(null)

  const [franchiseForm, setFranchiseForm] = useState<FranchiseFormState>({
    name: '',
    mobile: '',
    email: '',
    city: '',
    message: '',
  })
  const [franchiseError, setFranchiseError] = useState<string | null>(null)

  const handleContactSubmit = (event: FormEvent) => {
    event.preventDefault()
    const error = validateCommonFields(contactForm)
    if (error) {
      setContactError(error)
      return
    }
    setContactError(null)

    const message = [
      `*${shopInfo.name.toUpperCase()} – CONTACT ENQUIRY*`,
      '',
      `Name: ${contactForm.name}`,
      `Mobile: ${contactForm.mobile}`,
      `Email: ${contactForm.email}`,
      `Message: ${contactForm.message}`,
    ].join('\n')
    window.open(buildWhatsAppUrl(message), '_blank', 'noreferrer')
  }

  const handleFranchiseSubmit = (event: FormEvent) => {
    event.preventDefault()
    const error = validateCommonFields(franchiseForm) ?? (!franchiseForm.city.trim() ? 'Please enter your city.' : null)
    if (error) {
      setFranchiseError(error)
      return
    }
    setFranchiseError(null)

    const message = [
      `*${shopInfo.name.toUpperCase()} – FRANCHISE ENQUIRY*`,
      '',
      `Name: ${franchiseForm.name}`,
      `Mobile: ${franchiseForm.mobile}`,
      `Email: ${franchiseForm.email}`,
      `City: ${franchiseForm.city}`,
      `Message: ${franchiseForm.message}`,
    ].join('\n')
    window.open(buildWhatsAppUrl(message), '_blank', 'noreferrer')
  }

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.header}>
        <p className={styles.kicker}>Contact Us</p>
        <h2 className={styles.title}>{shopInfo.name}</h2>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Get In Touch</h3>
          <p className={styles.cardText}>{shopInfo.phone}</p>

          <div className={styles.quickActions}>
            <a href={`tel:${shopInfo.phone}`} className={`${styles.actionButton} ${styles.actionPrimary}`}>
              <Phone size={15} />
              Call Now
            </a>
            <a
              href={`https://wa.me/${shopInfo.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className={`${styles.actionButton} ${styles.actionSecondary}`}
            >
              <MessageCircle size={15} />
              WhatsApp Us
            </a>
          </div>

          <div className={styles.mapPlaceholder}>
            <MapPin size={18} style={{ margin: '0 auto 0.5rem' }} />
            Google Maps integration placeholder — add the real embed once the location is confirmed.
          </div>

          <form className={styles.form} onSubmit={handleContactSubmit} noValidate>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="contact-name">
                Name
              </label>
              <input
                id="contact-name"
                className={styles.input}
                value={contactForm.name}
                onChange={(event) => setContactForm((prev) => ({ ...prev, name: event.target.value }))}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="contact-mobile">
                Mobile Number
              </label>
              <input
                id="contact-mobile"
                className={styles.input}
                value={contactForm.mobile}
                onChange={(event) => setContactForm((prev) => ({ ...prev, mobile: event.target.value }))}
                inputMode="numeric"
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                className={styles.input}
                value={contactForm.email}
                onChange={(event) => setContactForm((prev) => ({ ...prev, email: event.target.value }))}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                className={styles.textarea}
                rows={3}
                value={contactForm.message}
                onChange={(event) => setContactForm((prev) => ({ ...prev, message: event.target.value }))}
                required
              />
            </div>
            {contactError && (
              <p className={styles.error} role="alert">
                {contactError}
              </p>
            )}
            <button type="submit" className={styles.submitButton}>
              <Mail size={14} style={{ display: 'inline', marginRight: '0.35rem' }} />
              Send via WhatsApp
            </button>
            <p className={styles.disclaimer}>
              This form opens WhatsApp with your details pre-filled — it does not submit directly, since no backend
              is connected yet.
            </p>
          </form>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Grow With Chaat Corner – Franchise Opportunities Available!</h3>
          <p className={styles.cardText}>
            Interested in opening a Chaat Corner in your city? Share your details below and we'll get in touch.
          </p>

          <form className={styles.form} onSubmit={handleFranchiseSubmit} noValidate>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="franchise-name">
                Name
              </label>
              <input
                id="franchise-name"
                className={styles.input}
                value={franchiseForm.name}
                onChange={(event) => setFranchiseForm((prev) => ({ ...prev, name: event.target.value }))}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="franchise-mobile">
                Mobile Number
              </label>
              <input
                id="franchise-mobile"
                className={styles.input}
                value={franchiseForm.mobile}
                onChange={(event) => setFranchiseForm((prev) => ({ ...prev, mobile: event.target.value }))}
                inputMode="numeric"
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="franchise-email">
                Email
              </label>
              <input
                id="franchise-email"
                type="email"
                className={styles.input}
                value={franchiseForm.email}
                onChange={(event) => setFranchiseForm((prev) => ({ ...prev, email: event.target.value }))}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="franchise-city">
                City
              </label>
              <input
                id="franchise-city"
                className={styles.input}
                value={franchiseForm.city}
                onChange={(event) => setFranchiseForm((prev) => ({ ...prev, city: event.target.value }))}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="franchise-message">
                Message
              </label>
              <textarea
                id="franchise-message"
                className={styles.textarea}
                rows={3}
                value={franchiseForm.message}
                onChange={(event) => setFranchiseForm((prev) => ({ ...prev, message: event.target.value }))}
                required
              />
            </div>
            {franchiseError && (
              <p className={styles.error} role="alert">
                {franchiseError}
              </p>
            )}
            <button type="submit" className={styles.submitButton}>
              <MessageCircle size={14} style={{ display: 'inline', marginRight: '0.35rem' }} />
              Send Enquiry via WhatsApp
            </button>
            <p className={styles.disclaimer}>
              Franchise enquiries are sent via WhatsApp for now — backend integration can be added later.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
