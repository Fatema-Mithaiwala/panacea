import { site } from '@/data/site'

/* The contact form's rules. The browser and the server both use them. */

export interface Inquiry {
  name: string
  email: string
  topic: string
  message: string
}

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>

export interface InquiryState {
  status: 'idle' | 'invalid' | 'failed' | 'sent'
  errors?: InquiryErrors
  /** Shown above the button when sending failed. */
  notice?: string
}

export const LIMITS = { name: 100, email: 254, message: 5000 }
const MIN_MESSAGE = 10

/** Hidden from people, so mostly bots fill it in. The name means nothing to a browser's autofill. */
export const TRAP = 'fm_hp_7'

/*
  Control characters, and invisible ones that can hide text or reverse it.
  Joiners (U+200C, U+200D) stay: Gujarati, Hindi and emoji need them.
*/
const HIDDEN = /(?![\n\t])\p{Cc}|[\u200B\u200E\u200F\u202A-\u202E\u2060\u2066-\u2069\uFEFF]/gu

const EMAIL = /^(?!\.)(?!.*\.\.)[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}(?<!\.)@(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?\.)+(?:\p{L}{2,63}|xn--[a-z0-9-]{2,59})$/iu

/** Slips people make in the biggest mail services. */
const TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outlook.con': 'outlook.com',
}

function checkEmail(email: string) {
  if (!email) return 'Enter your email address, so I can reply.'
  if (email.length > LIMITS.email || !EMAIL.test(email)) return 'Use an address like name@example.com.'
  const at = email.lastIndexOf('@') + 1
  const meant = TYPOS[email.slice(at).toLowerCase()]
  return meant && `Did you mean ${email.slice(0, at)}${meant}?`
}

/** Many links in one message is how most spam looks. */
export const looksLikeSpam = ({ message }: Inquiry) => (message.match(/https?:\/\//gi)?.length ?? 0) > 4

/** Cleans what was typed and checks it. */
export function readInquiry(data: FormData): { inquiry: Inquiry; errors: InquiryErrors } {
  const value = (key: string) => {
    const entry = data.get(key)
    return typeof entry === 'string' ? entry.replace(/\r\n?/g, '\n').replace(HIDDEN, '').normalize('NFC').trim() : ''
  }
  const inquiry: Inquiry = {
    name: value('name').replace(/\s+/g, ' '),
    email: value('email'),
    topic: value('topic'),
    message: value('message'),
  }

  const errors: InquiryErrors = {}
  if (!inquiry.name) errors.name = 'Enter your name.'
  else if (!/\p{L}/u.test(inquiry.name) || /[<>@/\\]|www\./i.test(inquiry.name)) errors.name = 'Use only your name, no links or symbols.'
  else if (inquiry.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`
  const email = checkEmail(inquiry.email)
  if (email) errors.email = email
  if (!site.contact.topics.includes(inquiry.topic)) errors.topic = 'Choose one of the topics.'
  if (!inquiry.message) errors.message = 'Write a sentence or two about the role or project.'
  else if (inquiry.message.length < MIN_MESSAGE) errors.message = `Write a little more, at least ${MIN_MESSAGE} characters.`
  else if (inquiry.message.length > LIMITS.message) errors.message = `Keep your message under ${LIMITS.message} characters.`
  return { inquiry, errors }
}
