let answer: boolean | null = null

/** Whether this device should get live 3D. The others get still images of the same figures. */
export function canRunScene() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (answer !== null) return answer
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  if (device.connection?.saveData) return (answer = false)
  if ((device.deviceMemory ?? 8) < 4 || device.hardwareConcurrency < 4) return (answer = false)
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return (answer = gl !== null)
}
