import { useState } from 'react'

const STORAGE_KEY = 'easycontract-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return []

    const parsed = JSON.parse(saved)
    return Array.isArray(parsed)
      ? parsed.filter((email) => typeof email === 'string')
      : []
  } catch {
    return []
  }
}

function Waitlist({ waitlist }) {
  const [email, setEmail] = useState('')
  const [emails, setEmails] = useState(readEmails)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setIsError(true)
      setMessage(waitlist.error)
      return
    }

    const exists = emails.some((item) => item.toLowerCase() === normalizedEmail)
    const nextEmails = exists ? emails : [...emails, normalizedEmail]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
      setEmails(nextEmails)
      setEmail('')
      setIsError(false)
      setMessage(waitlist.done)
    } catch {
      setIsError(true)
      setMessage(waitlist.storageError)
    }
  }

  return (
    <section className="section waitlist-section" id={waitlist.id}>
      <div className="container waitlist-inner">
        <p className="eyebrow">{waitlist.eyebrow}</p>
        <h2>{waitlist.title}</h2>
        <p>{waitlist.description}</p>

        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label className="waitlist-label" htmlFor="waitlist-email">
            {waitlist.placeholder}
          </label>
          <div className="waitlist-form-row">
            <input
              id="waitlist-email"
              name="email"
              type="email"
              value={email}
              placeholder={waitlist.placeholder}
              onChange={(event) => setEmail(event.target.value)}
              aria-describedby="waitlist-message"
            />
            <button type="submit">{waitlist.submitLabel}</button>
          </div>
          {message && (
            <p
              id="waitlist-message"
              className={`waitlist-message${isError ? ' is-error' : ''}`}
              role={isError ? 'alert' : 'status'}
            >
              {message}
            </p>
          )}
        </form>

        <p className="waitlist-count">
          {waitlist.countLabel} {emails.length}{waitlist.countSuffix}
        </p>
        <div className="waitlist-status">
          <span aria-hidden="true">✓</span>
          <p>{waitlist.notice}</p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
