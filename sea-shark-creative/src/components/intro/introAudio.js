/**
 * Optional procedural Web Audio API sound design for the cinematic intro.
 * Strictly OFF by default to respect browser autoplay policies and accessibility rules;
 * plays subtle sub-bass impact + crystalline glass scatter chimes only when the user enables Sound.
 */
class IntroSoundEngine {
  constructor() {
    this.ctx = null
    this.enabled = false
  }

  toggle() {
    this.enabled = !this.enabled
    if (this.enabled && !this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.enabled
  }

  playImpact() {
    if (!this.enabled || !this.ctx) return
    const now = this.ctx.currentTime

    // Deep sub-bass punch thump
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(140, now)
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.45)
    gain.gain.setValueAtTime(0.32, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5)
    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.start(now)
    osc.stop(now + 0.52)

    // Crystalline glass chime harmonics
    ;[1480, 2120, 2860, 3420].forEach((freq, idx) => {
      const cOsc = this.ctx.createOscillator()
      const cGain = this.ctx.createGain()
      cOsc.type = 'triangle'
      cOsc.frequency.setValueAtTime(freq, now + idx * 0.03)
      cGain.gain.setValueAtTime(0.05, now + idx * 0.03)
      cGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.35 + idx * 0.06)
      cOsc.connect(cGain)
      cGain.connect(this.ctx.destination)
      cOsc.start(now + idx * 0.03)
      cOsc.stop(now + 0.45 + idx * 0.06)
    })
  }

  playWaveReveal() {
    if (!this.enabled || !this.ctx) return
    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(196, now)
    osc.frequency.exponentialRampToValueAtTime(392, now + 0.65)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.09, now + 0.2)
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.85)
    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.start(now)
    osc.stop(now + 0.9)
  }
}

export const introSound = new IntroSoundEngine()
