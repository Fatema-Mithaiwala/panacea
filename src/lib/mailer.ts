import nodemailer from 'nodemailer'
import { site } from '@/data/site'
import type { Inquiry } from './inquiry'

/* Server only. Settings come from the environment, see .env.example. */

/** Sends one inquiry to the site's inbox. Replying to it answers the visitor. */
export async function deliver({ name, email, topic, message }: Inquiry, { suspicious = false } = {}) {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO, SMTP_HOST = 'smtp.gmail.com', SMTP_PORT = '465' } = process.env
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) throw new Error('GMAIL_USER and GMAIL_APP_PASSWORD are not set. See .env.example.')

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_PORT === '465',
    // Google shows the app password in groups of four.
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s/g, '') },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  })
  try {
    await transport.sendMail({
      // Gmail only sends as the account that logged in, so the visitor goes in
      // the name, the subject and replyTo instead.
      from: { name: `${name} (portfolio)`, address: GMAIL_USER },
      to: CONTACT_TO || site.email,
      replyTo: { name, address: email },
      subject: `${suspicious ? '[Possible spam] ' : ''}${topic}: ${name} (${email})`,
      // Plain text, so nothing a visitor writes can run as HTML.
      text: `From: ${name}\nEmail: ${email}\nAbout: ${topic}\n\n${message}`,
    })
  } finally {
    transport.close()
  }
}
