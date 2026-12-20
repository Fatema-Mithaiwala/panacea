/*
  Counts in memory, so each server instance counts for itself and a restart
  clears it. Enough to stop one visitor or script from flooding the inbox.
*/
const hits = new Map<string, number[]>()

/** Records one attempt. Returns false once `key` has used up `max` within `windowMs`. */
export function allow(key: string, max: number, windowMs: number) {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs)
  const ok = recent.length < max
  if (ok) recent.push(now)
  // Moved to the end, so the key dropped when full is always the least recent.
  hits.delete(key)
  hits.set(key, recent)
  if (hits.size > 5000) hits.delete(hits.keys().next().value!)
  return ok
}
