'use client'

import { type FormEvent, useState } from 'react'
import { site } from '@/data/site'

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

const field =
  'mt-2 w-full rounded-lg border border-steel-blue bg-obsidian px-4 py-3 text-base text-bone transition-colors duration-180 hover:border-stone-gray focus:border-ice-blue focus:outline-2 focus:outline-offset-0 focus:outline-ice-blue aria-invalid:border-error'

function ErrorText({ id, children }: { id: string; children?: string }) {
  return (
    <p id={id} className="mt-2 text-sm text-error empty:hidden">
      {children}
    </p>
  )
}

/**
 * Opens the visitor's email app with the message written out. To send from the
 * page instead, replace the `window.location` line with a call to a form service.
 */
export function InquiryForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [opened, setOpened] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? '').trim()

    const found: Errors = {}
    if (!value('name')) found.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(value('email'))) found.email = 'Enter an email address like name@example.com.'
    if (!value('message')) found.message = 'Write a sentence or two about your idea.'
    setErrors(found)

    const first = Object.keys(found)[0]
    if (first) {
      setOpened(false)
      ;(form.elements.namedItem(first) as HTMLElement).focus()
      return
    }

    const subject = `${value('type')}: inquiry from ${value('name')}`
    const body = [
      value('message'),
      '',
      `Project type: ${value('type')}`,
      `Budget: ${value('budget')}`,
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
    ].join('\r\n')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby="name-error" className={field} />
        <ErrorText id="name-error">{errors.name}</ErrorText>
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby="email-error" className={field} />
        <ErrorText id="email-error">{errors.email}</ErrorText>
      </div>
      <div>
        <label htmlFor="type">Project type</label>
        <select id="type" name="type" className={field}>
          {site.contact.projectTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="budget">Budget</label>
        <select id="budget" name="budget" className={field}>
          {site.contact.budgets.map((budget) => (
            <option key={budget}>{budget}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message">Your idea</label>
        <textarea id="message" name="message" rows={5} required aria-invalid={!!errors.message} aria-describedby="message-error" className={`${field} resize-y`} />
        <ErrorText id="message-error">{errors.message}</ErrorText>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="button-primary">
          Write the email
        </button>
        <p role="status" className="mt-4 text-sm leading-relaxed text-stone-gray">
          {opened
            ? `Your email app should now be open with the message ready to send. If it is not, write to ${site.email}.`
            : 'This opens your email app with everything filled in.'}
        </p>
      </div>
    </form>
  )
}
