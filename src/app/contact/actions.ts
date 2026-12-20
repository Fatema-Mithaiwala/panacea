'use server'

import { headers } from 'next/headers'
import { type InquiryState, looksLikeSpam, readInquiry, TRAP } from '@/lib/inquiry'
import { canReceiveMail } from '@/lib/mailDomain'
import { deliver } from '@/lib/mailer'
import { allow } from '@/lib/rateLimit'

const MINUTE = 60_000
const tooMany: InquiryState = {
  status: 'failed',
  notice: 'Too many messages in a short time. Wait a few minutes, or write to me directly.',
}

/** Checks an inquiry and emails it. Anyone can call this, so it trusts nothing it is given. */
export async function sendInquiry(data: FormData): Promise<InquiryState> {
  // The type is a promise from our own form only. A forged request can send anything.
  if (!(data instanceof FormData)) return { status: 'invalid' }

  const { inquiry, errors } = readInquiry(data)
  if (Object.keys(errors).length) return { status: 'invalid', errors }

  const visitor = (await headers()).get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (!allow(`check:${visitor}`, 20, 10 * MINUTE)) return tooMany
  if (!(await canReceiveMail(inquiry.email))) {
    return { status: 'invalid', errors: { email: 'This email domain cannot receive mail. Check it for a typo.' } }
  }
  if (!allow(`visitor:${visitor}`, 5, 10 * MINUTE) || !allow('everyone', 60, 60 * MINUTE)) return tooMany
  try {
    // Autofill can spring the trap too, so the message is marked, never dropped.
    await deliver(inquiry, { suspicious: !!data.get(TRAP) || looksLikeSpam(inquiry) })
    console.info('Contact form: one message accepted by the mail server.')
    return { status: 'sent' }
  } catch (error) {
    // The log gets the reason, never the visitor's message.
    console.error('Contact form: sending failed.', error instanceof Error ? error.message : error)
    return { status: 'failed', notice: 'Your message could not be sent. Try again, or write to me directly.' }
  }
}
