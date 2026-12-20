'use client'

import { type FormEvent, useEffect, useRef, useState, useSyncExternalStore, useTransition } from 'react'
import { sendInquiry } from '@/app/contact/actions'
import { site } from '@/data/site'
import { type InquiryErrors, type InquiryState, LIMITS, readInquiry, TRAP } from '@/lib/inquiry'
import { Sent } from './Sent'

/** One open line to write on. It turns ice blue while in use. */
const field =
  'block w-full border-b border-steel-blue bg-transparent py-1.5 font-display text-lg font-light text-bone outline-none transition-[border-color,box-shadow] duration-250 placeholder:text-steel-blue hover:border-stone-gray focus:border-ice-blue focus:shadow-[0_1px_0_var(--color-ice-blue)] aria-invalid:border-error lg:mt-1 lg:py-3 lg:text-2xl'

/** On phones the label sits on the line, beside what is typed. */
const line = 'group max-sm:grid max-sm:grid-cols-[4rem_minmax(0,1fr)] max-sm:items-baseline max-sm:[&>p]:col-start-2'

/** From here on the message shows how much room is left. */
const NEARLY_FULL = LIMITS.message - 500

const never = () => () => {}

const FIELDS = ['name', 'email', 'topic', 'message'] as const

function ErrorText({ id, children }: { id: string; children?: string }) {
  return (
    // Always takes up its line, so nothing moves under the pointer when an error appears.
    <p id={id} className="min-h-5 text-sm text-error lg:mt-2">
      {children}
    </p>
  )
}

/** Sends the visitor's message through the server action in app/contact/actions.ts. */
export function InquiryForm() {
  const form = useRef<HTMLFormElement>(null)
  const again = useRef(false)
  const [state, setState] = useState<InquiryState>({ status: 'idle' })
  const [pending, startTransition] = useTransition()
  const [length, setLength] = useState(0)
  // False until the page's script runs. Sending before that would put the fields in the address bar.
  const ready = useSyncExternalStore(never, () => true, () => false)
  const errors = state.errors ?? {}

  /** Checks one field as the visitor leaves it, and again as they fix it. */
  const check = (target: EventTarget, fixing: boolean) => {
    const { name, value } = target as HTMLInputElement
    const key = FIELDS.find((item) => item === name)
    if (!key || (fixing ? !errors[key] : !value.trim())) return
    const error = readInquiry(new FormData(form.current!)).errors[key]
    if (error !== errors[key]) setState((now) => ({ ...now, errors: { ...now.errors, [key]: error } }))
  }

  const showErrors = (found: InquiryErrors) => {
    setState({ status: 'invalid', errors: found })
    const first = FIELDS.find((name) => found[name])
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }

  // "Write another" takes its own button away, so focus moves on to the first field.
  useEffect(() => {
    if (!again.current || state.status !== 'idle') return
    again.current = false
    form.current?.querySelector('input')?.focus()
  }, [state])

  const writeAnother = () => {
    again.current = true
    setLength(0)
    setState({ status: 'idle' })
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    const found = readInquiry(data).errors
    if (Object.keys(found).length) return showErrors(found)

    setState({ status: 'idle' })
    startTransition(async () => {
      let result: InquiryState
      try {
        result = await sendInquiry(data)
      } catch {
        result = { status: 'failed', notice: 'The message did not reach the server. Check your connection and try again.' }
      }
      startTransition(() => (result.errors ? showErrors(result.errors) : setState(result)))
    })
  }

  if (state.status === 'sent') return <Sent onAgain={writeAnother} />

  return (
    <form
      ref={form}
      method="post"
      noValidate
      onSubmit={submit}
      onBlur={(event) => check(event.target, false)}
      onChange={(event) => check(event.target, true)}
      className="grid gap-x-10 gap-y-1 sm:grid-cols-2 lg:gap-y-5"
    >
      <div className={line}>
        <label htmlFor="name" className="text-stone-gray transition-colors duration-180 group-focus-within:text-ice-blue">Name</label>
        <input id="name" name="name" autoComplete="name" autoCapitalize="words" required maxLength={LIMITS.name} aria-invalid={!!errors.name} aria-describedby="name-error" className={field} />
        <ErrorText id="name-error">{errors.name}</ErrorText>
      </div>
      <div className={line}>
        <label htmlFor="email" className="text-stone-gray transition-colors duration-180 group-focus-within:text-ice-blue">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required maxLength={LIMITS.email} aria-invalid={!!errors.email} aria-describedby="email-error" className={field} />
        <ErrorText id="email-error">{errors.email}</ErrorText>
      </div>
      <fieldset className="mb-2 min-w-0 sm:col-span-2 lg:mb-4" aria-describedby="topic-error">
        <legend className="text-stone-gray [@media(max-height:619px)]:max-lg:sr-only">What is it about?</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:mt-3">
          {site.contact.topics.map((topic, i) => (
            <label
              key={topic}
              className="flex min-h-10 cursor-pointer items-center justify-center rounded-full border border-line-strong px-2 text-[0.8125rem] whitespace-nowrap min-[360px]:text-sm sm:px-5 lg:min-h-11 lg:text-base transition-colors duration-180 hover:border-ice-blue has-checked:border-ice-blue has-checked:bg-ice-blue/12 has-checked:text-ice-blue lg:px-5 lg:has-checked:bg-ice-blue lg:has-checked:text-black-basalt has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ice-blue"
            >
              <input type="radio" name="topic" value={topic} defaultChecked={i === 0} className="sr-only" />
              {topic}
            </label>
          ))}
        </div>
        {errors.topic && <ErrorText id="topic-error">{errors.topic}</ErrorText>}
      </fieldset>
      <div className="group sm:col-span-2">
        <label htmlFor="message" className="text-stone-gray transition-colors duration-180 group-focus-within:text-ice-blue">Message</label>
        <textarea id="message" name="message" rows={2} required maxLength={LIMITS.message} onInput={(event) => setLength(event.currentTarget.value.length)} aria-invalid={!!errors.message} aria-describedby="message-error" className={`${field} field-sizing-content max-h-40 min-h-15 lg:max-h-96 lg:min-h-32 resize-none leading-relaxed`} />
        <div className="flex justify-between gap-6">
          <ErrorText id="message-error">{errors.message}</ErrorText>
          {length > NEARLY_FULL && <p className="mt-2 text-sm whitespace-nowrap text-stone-gray">{LIMITS.message - length} characters left</p>}
        </div>
      </div>
      {/* Out of sight and out of the tab order. A filled-in value gives a bot away. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor={TRAP}>Leave this empty</label>
        <input id={TRAP} name={TRAP} tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-bwignore />
      </div>
      <div className="max-lg:text-center sm:col-span-2">
        <div role="alert" className="mb-5 text-error empty:hidden">
          {state.status === 'failed' && (
            <>
              {state.notice}{' '}
              <a href={`mailto:${site.email}`} className="text-bone underline underline-offset-4 hover:text-ice-blue">
                {site.email}
              </a>
            </>
          )}
        </div>
        {/* Stays focusable while sending, so keyboard users keep their place. */}
        <button type="submit" disabled={!ready} aria-disabled={pending} className="button-primary aria-disabled:cursor-progress aria-disabled:opacity-60">
          {pending ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  )
}
