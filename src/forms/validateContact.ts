export type ContactValues = { name: string; email: string; message: string }
export type ContactErrorKey = 'nameRequired' | 'emailRequired' | 'emailInvalid' | 'messageRequired'
export type ContactErrors = Partial<Record<keyof ContactValues, ContactErrorKey>>

/** Email rule of FR-28: one "@", non-empty local part, a dotted domain, a TLD of 2+ letters. */
export function isValidEmail(value: string): boolean {
  if (/\s/.test(value)) return false
  const parts = value.split('@')
  if (parts.length !== 2) return false
  const [local, domain] = parts
  if (local === '' || !domain.includes('.')) return false
  if (domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) return false
  const tld = domain.slice(domain.lastIndexOf('.') + 1)
  return /^\p{L}{2,}$/u.test(tld)
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (values.name.trim() === '') errors.name = 'nameRequired'
  const email = values.email.trim()
  if (email === '') errors.email = 'emailRequired'
  else if (!isValidEmail(email)) errors.email = 'emailInvalid'
  if (values.message.trim() === '') errors.message = 'messageRequired'
  return errors
}
