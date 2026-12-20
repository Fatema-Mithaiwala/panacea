import { Resolver } from 'node:dns/promises'

/* Server only. */

const code = (error: unknown) => (error as { code?: string }).code

/**
 * False only when an address's domain certainly cannot receive mail, which is
 * nearly always a typo. Any doubt, such as a slow lookup, counts as true.
 */
export async function canReceiveMail(email: string) {
  const domain = email.slice(email.lastIndexOf('@') + 1)
  const resolver = new Resolver({ timeout: 2000, tries: 1 })
  try {
    // A single empty record is how a domain says it takes no mail.
    const servers = await resolver.resolveMx(domain)
    return servers.some((server) => server.exchange && server.exchange !== '.')
  } catch (error) {
    if (code(error) === 'ENOTFOUND') return false
    if (code(error) !== 'ENODATA') return true
  }
  // Without mail records, mail goes to the domain's own address, if it has one.
  try {
    await resolver.resolve4(domain)
    return true
  } catch (error) {
    return code(error) !== 'ENODATA' && code(error) !== 'ENOTFOUND'
  }
}
