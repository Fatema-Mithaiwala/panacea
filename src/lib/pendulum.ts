export interface PendulumConfig {
  /** Seconds for one full swing. Longer lines swing slower. */
  period: number
  /** How quickly the swing dies down, per second. */
  damping: number
}

/** In founder order: loose and long, short and tight, settles last. */
export const swings: PendulumConfig[] = [
  { period: 2.7, damping: 1.5 },
  { period: 1.6, damping: 2.6 },
  { period: 2.15, damping: 1.2 },
]

const STEP = 1 / 120

/** A damped pendulum with a card that lags behind on its clip. Angles are in degrees. */
export class Pendulum {
  angle = 0
  velocity = 0
  cardAngle = 0
  cardVelocity = 0
  tiltX = 0
  tiltY = 0
  targetTiltX = 0
  targetTiltY = 0
  private time = 0
  private config: PendulumConfig
  private limit: number

  constructor(config: PendulumConfig, limit: number) {
    this.config = config
    this.limit = limit
  }

  kick(degreesPerSecond: number) {
    const ceiling = this.limit * 4
    this.velocity = Math.max(-ceiling, Math.min(ceiling, this.velocity + degreesPerSecond))
  }

  /** Moves time forward. Returns false once everything is at rest. */
  advance(seconds: number) {
    this.time += Math.min(seconds, 0.1)
    const stiffness = ((Math.PI * 2) / this.config.period) ** 2
    while (this.time >= STEP) {
      this.time -= STEP
      // Past the limit the line stiffens, so it slows down instead of hitting a wall.
      const over = Math.max(0, Math.abs(this.angle) - this.limit) * Math.sign(this.angle)
      const pull = -stiffness * (this.angle + over * 8) - this.config.damping * this.velocity
      this.velocity += pull * STEP
      this.angle += this.velocity * STEP

      const cardPull = -70 * this.cardAngle - 5 * this.cardVelocity - 0.5 * pull
      this.cardVelocity += cardPull * STEP
      this.cardAngle += this.cardVelocity * STEP

      this.tiltX += (this.targetTiltX - this.tiltX) * 0.06
      this.tiltY += (this.targetTiltY - this.tiltY) * 0.06
    }

    const moving =
      Math.abs(this.angle) +
        Math.abs(this.velocity) * 0.2 +
        Math.abs(this.cardAngle) +
        Math.abs(this.cardVelocity) * 0.2 +
        Math.abs(this.targetTiltX - this.tiltX) +
        Math.abs(this.targetTiltY - this.tiltY) >
      0.1
    if (!moving) {
      this.angle = this.velocity = this.cardAngle = this.cardVelocity = 0
      this.tiltX = this.targetTiltX
      this.tiltY = this.targetTiltY
    }
    return moving
  }
}
