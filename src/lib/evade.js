// Shared "evasive element" engine.
// One pointer listener + one rAF loop for every registered decorative element. Elements dodge
// away from the cursor, settle where they land, and drift home once the cursor has gone.
// Disabled on touch/coarse pointers and when the visitor prefers reduced motion.

// Behaviour presets — radius: how close the cursor gets (px, measured to the element's edge)
// before it dodges; escape: how far it jumps; rotate: max tilt (deg); max: furthest it may stray from home.
export const EVADE_PRESETS = {
  tag: { radius: 70, escape: 110, rotate: 12, max: 170 },
  sticker: { radius: 60, escape: 90, rotate: 16, max: 140 },
  card: { radius: 50, escape: 80, rotate: 7, max: 120 },
  note: { radius: 45, escape: 60, rotate: 6, max: 90 },
  mascot: { radius: 40, escape: 70, rotate: 10, max: 110 },
}

export const EVADE_CONFIG = {
  cooldown: 260, // ms between dodges of the same element
  returnDelay: 2600, // ms the cursor must stay away before an element drifts home
  maxPerFrame: 2, // only the nearest few elements react at once
  margin: 8, // keep elements this far inside the viewport
}

const entries = new Set()
let pointer = null
let frame = 0
let enabled = false
let started = false

function canRun() {
  if (typeof window === 'undefined') return false
  const fine = window.matchMedia('(pointer: fine)').matches
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return fine && !reduce
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(tick)
}

function onMove(e) {
  if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
  pointer = { x: e.clientX, y: e.clientY }
  schedule()
}
const onLeave = () => {
  pointer = null
  schedule()
}

function sendHome(en) {
  en.tx.set(0)
  en.ty.set(0)
  en.tr.set(0)
}

function tick() {
  frame = 0
  if (!enabled) return
  const now = performance.now()
  const vw = window.innerWidth
  const vh = window.innerHeight
  const { margin } = EVADE_CONFIG

  // Measure everything first (batched reads), then act on the nearest few
  const measured = []
  for (const en of entries) {
    const r = en.el.getBoundingClientRect()
    if (r.width === 0 || r.bottom < -200 || r.top > vh + 200) continue
    let edge = Infinity
    if (pointer) {
      const dx = Math.max(r.left - pointer.x, 0, pointer.x - r.right)
      const dy = Math.max(r.top - pointer.y, 0, pointer.y - r.bottom)
      edge = Math.hypot(dx, dy)
    }
    measured.push({ en, r, edge })
  }
  measured.sort((a, b) => a.edge - b.edge)

  let reacted = 0
  let pending = false
  for (const { en, r, edge } of measured) {
    const p = en.preset
    const near = edge < p.radius

    if (near && reacted < EVADE_CONFIG.maxPerFrame) {
      reacted++
      en.lastNear = now
      if (now - en.lastJump < EVADE_CONFIG.cooldown) {
        pending = true
        continue
      }
      en.lastJump = now

      // Direction: from the cursor through the element's centre, with a random twist
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      let ang = Math.atan2(cy - pointer.y, cx - pointer.x) + (Math.random() - 0.5) * 1.3
      const dist = p.escape * (0.75 + Math.random() * 0.6) * (1 - (edge / p.radius) * 0.4)

      // Current animated offset vs target offset
      const curX = en.x.get()
      const curY = en.y.get()
      let nx = en.tx.get() + Math.cos(ang) * dist
      let ny = en.ty.get() + Math.sin(ang) * dist

      // Stay on a leash around home; if cornered, bounce the other way
      const mag = Math.hypot(nx, ny)
      if (mag > p.max) {
        ang += Math.PI * (0.6 + Math.random() * 0.8)
        nx = en.tx.get() + Math.cos(ang) * dist
        ny = en.ty.get() + Math.sin(ang) * dist
        const m2 = Math.hypot(nx, ny)
        if (m2 > p.max) {
          nx *= p.max / m2
          ny *= p.max / m2
        }
      }

      // Keep the element inside the viewport (relative to where it is drawn now)
      const left = r.left + (nx - curX)
      const right = r.right + (nx - curX)
      const top = r.top + (ny - curY)
      const bottom = r.bottom + (ny - curY)
      if (left < margin) nx += margin - left
      if (right > vw - margin) nx -= right - (vw - margin)
      if (top < margin + 48) ny += margin + 48 - top // stay below the fixed navbar
      if (bottom > vh - margin) ny -= bottom - (vh - margin)

      en.tx.set(nx)
      en.ty.set(ny)
      en.tr.set((Math.random() < 0.5 ? -1 : 1) * p.rotate * (0.5 + Math.random() * 0.5))
    } else if (!near && (en.tx.get() || en.ty.get())) {
      // Drift home once the cursor has been away for a while
      if (now - en.lastNear > EVADE_CONFIG.returnDelay && edge > p.radius * 2.5) sendHome(en)
      else pending = true
    }
  }
  if (pending) setTimeout(schedule, 120)
}

function updateEnabled() {
  enabled = canRun()
  if (!enabled) entries.forEach(sendHome)
}

function start() {
  if (started || typeof window === 'undefined') return
  started = true
  updateEnabled()
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('scroll', schedule, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  window.matchMedia('(pointer: fine)').addEventListener('change', updateEnabled)
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', updateEnabled)
}

function stop() {
  if (!started || entries.size) return
  started = false
  cancelAnimationFrame(frame)
  frame = 0
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('scroll', schedule)
  document.documentElement.removeEventListener('pointerleave', onLeave)
  window.matchMedia('(pointer: fine)').removeEventListener('change', updateEnabled)
  window.matchMedia('(prefers-reduced-motion: reduce)').removeEventListener('change', updateEnabled)
}

// Register an element. `targets` are motion values the engine writes to (tx/ty/tr) and
// reads the spring-animated position from (x/y). Returns an unregister function.
export function registerEvader(el, preset, targets) {
  const en = { el, preset, ...targets, lastJump: 0, lastNear: 0 }
  entries.add(en)
  start()
  return () => {
    entries.delete(en)
    stop()
  }
}
