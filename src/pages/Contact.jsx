import { useState } from 'react'
import Container from '../components/Container.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { profile } from '../data/profile.js'

const emptyForm = { name: '', email: '', message: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Enter your name.'
  if (!form.email.trim()) errors.email = 'Enter your email address.'
  else if (!emailPattern.test(form.email))
    errors.email = 'Enter a valid email address, like name@example.com.'
  if (form.message.trim().length < 10)
    errors.message = 'Write a message of at least 10 characters.'
  return errors
}

const linkClass = 'font-semibold text-brand underline-offset-4 hover:underline'

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  usePageTitle('Contact')
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const inputClass = (field) =>
    `mt-1 w-full rounded-md border bg-white px-3 py-2 ${
      errors[field] ? 'border-red-700' : 'border-line'
    }`

  const describe = (field) =>
    errors[field] ? { 'aria-invalid': true, 'aria-describedby': `${field}-error` } : {}

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)

    if (Object.keys(found).length > 0) {
      setStatus({ type: 'error', text: 'Please fix the fields marked below.' })
      return
    }

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus({
      type: 'success',
      text: `Your email app should open with the message ready to send. If it doesn't, email me directly at ${profile.email}.`,
    })
    setForm(emptyForm)
  }

  return (
    <Container className="py-12 md:py-16">
      <h1 className="text-4xl font-bold sm:text-5xl">Contact</h1>
      <p className="mt-4 max-w-prose text-muted">
        Have a project, a question, or an opportunity? Send me a message.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <section aria-labelledby="direct-heading">
          <h2 id="direct-heading" className="text-2xl font-bold">
            Reach me directly
          </h2>
          <ul className="mt-4 space-y-2">
            <li>
              Email:{' '}
              <a className={linkClass} href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            {profile.github && (
              <li>
                GitHub:{' '}
                <a className={linkClass} href={profile.github}>
                  {profile.github.replace('https://', '')}
                </a>
              </li>
            )}
            {profile.linkedin && (
              <li>
                LinkedIn:{' '}
                <a className={linkClass} href={profile.linkedin}>
                  {profile.linkedin.replace('https://', '')}
                </a>
              </li>
            )}
          </ul>
        </section>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <h2 className="text-2xl font-bold">Send a message</h2>

          {status && (
            <p
              role={status.type === 'error' ? 'alert' : 'status'}
              className={`rounded-md border p-3 font-semibold ${
                status.type === 'error'
                  ? 'border-red-700 bg-red-50 text-red-800'
                  : 'border-accent bg-accent/10 text-accent'
              }`}
            >
              {status.text}
            </p>
          )}

          <Field id="name" label="Your name" error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              className={inputClass('name')}
              {...describe('name')}
            />
          </Field>

          <Field id="email" label="Your email" error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className={inputClass('email')}
              {...describe('email')}
            />
          </Field>

          <Field id="message" label="Message" error={errors.message}>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              className={inputClass('message')}
              {...describe('message')}
            />
          </Field>

          <button
            type="submit"
            className="rounded-md bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Send message
          </button>
        </form>
      </div>
    </Container>
  )
}
