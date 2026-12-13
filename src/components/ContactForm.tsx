import { useRef, useState, type FormEvent } from 'react'
import {
  validateContact,
  type ContactErrors,
  type ContactValues,
} from '../forms/validateContact'
import { useMessages } from '../i18n/messages'

const EMPTY: ContactValues = { name: '', email: '', message: '' }
const FIELDS = ['name', 'email', 'message'] as const

/**
 * Validation demo (FR-28, FR-29): the data lives only in component state.
 * Nothing is sent over the network or written to any storage.
 */
export default function ContactForm() {
  const messages = useMessages()
  const text = messages.contactForm
  const [values, setValues] = useState<ContactValues>(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [checked, setChecked] = useState(false)
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  }

  function handleChange(field: keyof ContactValues, value: string) {
    const next = { ...values, [field]: value }
    setValues(next)
    setChecked(false)
    // After the first submit, errors follow the visitor's corrections.
    if (submitted) setErrors(validateContact(next))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateContact(values)
    setSubmitted(true)
    setErrors(found)
    const firstInvalid = FIELDS.find((field) => found[field])
    if (firstInvalid) {
      setChecked(false)
      refs[firstInvalid].current?.focus()
      return
    }
    // Valid: confirm honestly, then clear the fields. No request, no storage.
    setChecked(true)
    setValues(EMPTY)
    setSubmitted(false)
  }

  function field(name: keyof ContactValues, label: string, multiline = false) {
    const error = errors[name]
    const errorId = `contact-${name}-error`
    const shared = {
      id: `contact-${name}`,
      name,
      value: values[name],
      className: 'form-control',
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? errorId : undefined,
      onChange: (event: { target: { value: string } }) => handleChange(name, event.target.value),
    }
    return (
      <div className={error ? 'form-field has-error' : 'form-field'}>
        <label className="form-label" htmlFor={shared.id}>
          {label}
        </label>
        {multiline ? (
          <textarea {...shared} ref={refs.message} rows={5} />
        ) : (
          <input
            {...shared}
            ref={refs[name as 'name' | 'email']}
            type={name === 'email' ? 'email' : 'text'}
            autoComplete={name === 'email' ? 'email' : 'name'}
          />
        )}
        {error ? (
          <p className="form-error" id={errorId}>
            {text.errors[error]}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit} aria-labelledby="contact-form-title">
      <h2 className="contact-form-title" id="contact-form-title">
        {text.title}
      </h2>
      <p className="section-note">{text.note}</p>
      {field('name', text.name)}
      {field('email', text.email)}
      {field('message', text.message, true)}
      <button className="button button-primary" type="submit">
        {text.submit}
      </button>
      <div role="status">
        {checked ? <p className="form-success">{text.success}</p> : null}
      </div>
    </form>
  )
}
