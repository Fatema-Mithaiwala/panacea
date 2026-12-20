/**
 * Follows the mouse, or a finger while it is on the screen, as -1 to 1 across
 * the window. Calls back with 0, 0 when the finger lifts. Returns the cleanup.
 */
export function followPointer(callback: (x: number, y: number) => void, target: HTMLElement | Window = window) {
  const send = ({ clientX, clientY }: { clientX: number; clientY: number }) =>
    callback((clientX / window.innerWidth) * 2 - 1, (clientY / window.innerHeight) * 2 - 1)
  const mouse = (event: Event) => {
    if ((event as PointerEvent).pointerType === 'mouse') send(event as PointerEvent)
  }
  // Touch events keep coming while the page scrolls. Pointer events stop.
  const touch = (event: Event) => send((event as TouchEvent).touches[0])
  const lift = () => callback(0, 0)

  const listeners = [
    ['pointermove', mouse],
    ['touchstart', touch],
    ['touchmove', touch],
    ['touchend', lift],
    ['touchcancel', lift],
  ] as const
  for (const [type, listener] of listeners) target.addEventListener(type, listener, { passive: true })
  return () => {
    for (const [type, listener] of listeners) target.removeEventListener(type, listener)
  }
}
