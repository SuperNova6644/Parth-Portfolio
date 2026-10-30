import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, animate } from 'framer-motion'
import { img } from '../data/site'

/*
  Infinite, Figma-like canvas.
  - Camera = { x, y, z }: screen = world * z + (x, y)
  - Pan:   drag empty space · wheel / trackpad scroll · hold Space + drag · middle mouse · 1-finger touch
  - Zoom:  ctrl/⌘ + wheel · trackpad pinch · 2-finger pinch · ctrl +/-/0 · shift+1 to fit · buttons
  - Items: drag & drop anywhere (stored in world coordinates)
*/

const MIN_ZOOM = 0.1
const MAX_ZOOM = 4
const RULER = 24 // ruler thickness in px

const PHOTOS = [
  { id: 'dePDiIbQ0pEr3GA9qJX5vggP8c.png', x: 40, y: 30, s: 300, r: 3 },
  { id: 'hkqAE76OI4thM32d4iwu4EFQps.png', x: 690, y: 10, s: 250, r: 6 },
  { id: '21grU6l1dWSbhywxo3slnW2OaO0.png', x: 1150, y: 30, s: 170 },
  { id: 'ImWtq4yKP0WdM1PBrSczsl11z1A.png', x: 1240, y: 250, s: 150, r: -4 },
  { id: 'Ay6UwXx6wHLQOecM35hd5LRxp7M.svg', x: 930, y: 300, s: 140 },
  { id: 'wjJVW6wXiEdpt3FsVxX6WgN57A.svg', x: 110, y: 380, s: 150 },
  { id: 'h4E4SLgLCRWR0vwuAQOQvUvGn0.png', x: 180, y: 540, s: 220, r: 8 },
  { id: '8WCddJF9lKOfd38rMGa4CTi7egs.png', x: 560, y: 480, s: 270, r: 5 },
  { id: 'j1txL4jzAkhcOCLvdJyu7cdmdc.svg', x: 450, y: 700, s: 83 },
  { id: 'GeBUV4VcRCbGk0YtC0xD3Hts4.png', x: 990, y: 560, s: 380, r: -6 },
  { id: 'JUnMqT8Qvgy4qXyHMyMFixluE.svg', x: 1300, y: 470, s: 110 },
  { id: 'htQBJ0hwpd8OwRHUnkgEDJuVDo.png', x: 230, y: 860, s: 220, r: -3 },
  { id: 'HTUAceLZFBiFgG7xm5wwwQXQM.png', x: 640, y: 830, s: 300, r: 4 },
]

const LABELS = [
  { id: 'nothing big, still feels nice', x: 90, y: 300, bg: 'var(--color-cream)', r: -3 },
  { id: 'Brain’s messy, but it’s okay', x: 600, y: 230, bg: 'var(--color-sky)', r: 6 },
  { id: 'Good weather', x: 1130, y: 200, bg: 'var(--color-mint)', r: -6 },
  { id: 'Random shot', x: 90, y: 620, bg: 'var(--color-blush)', r: 8 },
  { id: 'Tiny moments', x: 640, y: 450, bg: 'var(--color-cream)', r: -4 },
  { id: 'Not sure what I’m doing', x: 1020, y: 520, bg: 'var(--color-sky)', r: 5 },
  { id: 'bus bus bus', x: 150, y: 920, bg: 'var(--color-blush)', r: -5 },
  { id: 'flower!', x: 900, y: 1060, bg: 'var(--color-mint)', r: 7 },
]

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const initialPositions = () => Object.fromEntries([...PHOTOS, ...LABELS].map((i) => [i.id, { x: i.x, y: i.y }]))

// Pick a "nice" ruler step so labels stay ~80px apart at any zoom
function niceStep(z) {
  const target = 80 / z
  const steps = [10, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000]
  return steps.find((s) => s >= target) || 10000
}

function Rulers({ cam, size, pointer }) {
  const step = niceStep(cam.z)
  const minor = step / 5
  const ticks = (len, offset) => {
    const start = Math.floor(-offset / cam.z / minor) * minor
    const end = (len - offset) / cam.z
    const out = []
    for (let w = start; w <= end; w += minor) out.push(Math.round(w * 1000) / 1000)
    return out
  }
  const isMajor = (w) => Math.abs(w / step - Math.round(w / step)) < 1e-6

  return (
    <>
      <div className="pointer-events-none absolute top-0 right-0 left-0 z-20 overflow-hidden border-b border-rule bg-white" style={{ height: RULER }}>
        {ticks(size.w, cam.x).map((w) => {
          const major = isMajor(w)
          return (
            <div key={w} className="absolute bottom-0" style={{ left: w * cam.z + cam.x }}>
              <div className="w-px bg-tick" style={{ height: major ? 9 : 4 }} />
              {major && <span className="absolute bottom-[10px] left-[3px] text-[9px] leading-none whitespace-nowrap text-tick">{w}</span>}
            </div>
          )
        })}
        {pointer && (
          <div className="absolute top-0 bottom-0 w-px bg-cyan" style={{ left: pointer.sx }}>
            <span className="absolute top-[2px] left-[3px] rounded-[2px] bg-cyan px-[3px] text-[9px] leading-[12px] text-onaccent">{Math.round(pointer.wx)}</span>
          </div>
        )}
      </div>
      <div className="pointer-events-none absolute top-0 bottom-0 left-0 z-20 overflow-hidden border-r border-rule bg-white" style={{ width: RULER }}>
        {ticks(size.h, cam.y).map((w) => {
          const major = isMajor(w)
          return (
            <div key={w} className="absolute right-0" style={{ top: w * cam.z + cam.y }}>
              <div className="ml-auto h-px bg-tick" style={{ width: major ? 9 : 4 }} />
              {major && (
                <span className="absolute top-[3px] right-[11px] origin-top-right -rotate-90 text-[9px] leading-none whitespace-nowrap text-tick">{w}</span>
              )}
            </div>
          )
        })}
        {pointer && (
          <div className="absolute right-0 left-0 h-px bg-cyan" style={{ top: pointer.sy }}>
            <span className="absolute top-[3px] right-[11px] origin-top-right -rotate-90 rounded-[2px] bg-cyan px-[3px] text-[9px] leading-[12px] text-onaccent">
              {Math.round(pointer.wy)}
            </span>
          </div>
        )}
      </div>
      <div className="absolute top-0 left-0 z-30 border-r border-b border-rule bg-white" style={{ width: RULER, height: RULER }} />
    </>
  )
}

function Controls({ zoom, onZoomIn, onZoomOut, onReset, onFit }) {
  const btn = 't-mono ty-m14 flex h-8 min-w-8 items-center justify-center rounded-md px-2 transition-colors hover:bg-ink hover:text-white'
  return (
    <div
      onPointerDown={(e) => e.stopPropagation()}
      className="absolute right-4 bottom-4 z-30 flex items-center gap-1 rounded-xl bg-white p-1 shadow-[0_0.3px_0.9px_-0.8px_rgba(0,0,0,0.13),0_1.1px_3.4px_-1.7px_rgba(0,0,0,0.13),0_5px_15px_-2.5px_rgba(0,0,0,0.11)]"
    >
      <button type="button" className={btn} onClick={onZoomOut} aria-label="Zoom out">
        −
      </button>
      <button type="button" className={`${btn} w-16`} onClick={onReset} title="Reset to 100%">
        {Math.round(zoom * 100)}%
      </button>
      <button type="button" className={btn} onClick={onZoomIn} aria-label="Zoom in">
        +
      </button>
      <span className="mx-1 h-5 w-px bg-rule" />
      <button type="button" className={btn} onClick={onFit} title="Zoom to fit (Shift+1)">
        Fit
      </button>
    </div>
  )
}

export default function Playground() {
  const view = useRef(null)
  const [cam, setCam] = useState({ x: 0, y: 0, z: 1 })
  const camRef = useRef(cam)
  camRef.current = cam
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [pos, setPos] = useState(initialPositions)
  const posRef = useRef(pos)
  posRef.current = pos
  const [order, setOrder] = useState({})
  const [dragging, setDragging] = useState(null)
  const [panning, setPanning] = useState(false)
  const [pointer, setPointer] = useState(null)
  const [hint, setHint] = useState(true)
  const top = useRef(10)
  const gesture = useRef(null)
  const touches = useRef(new Map())
  const pinch = useRef(null)
  const space = useRef(false)
  const camAnim = useRef(null)

  const setCamera = useCallback((next) => {
    camAnim.current?.stop()
    setCam((c) => (typeof next === 'function' ? next(c) : next))
  }, [])

  // Zoom keeping the screen point (sx, sy) fixed under the cursor
  const zoomAt = useCallback(
    (nextZ, sx, sy) =>
      setCamera((c) => {
        const z = clamp(nextZ, MIN_ZOOM, MAX_ZOOM)
        const wx = (sx - c.x) / c.z
        const wy = (sy - c.y) / c.z
        return { z, x: sx - wx * z, y: sy - wy * z }
      }),
    [setCamera],
  )

  const flyTo = useCallback((target) => {
    camAnim.current?.stop()
    const from = camRef.current
    camAnim.current = animate(0, 1, {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (t) => setCam({ x: from.x + (target.x - from.x) * t, y: from.y + (target.y - from.y) * t, z: from.z + (target.z - from.z) * t }),
    })
  }, [])

  const fitAll = useCallback(() => {
    const el = view.current
    if (!el) return
    const w = el.clientWidth - RULER
    const h = el.clientHeight - RULER
    const p = posRef.current
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
    const add = (x, y, w2, h2) => {
      minX = Math.min(minX, x)
      minY = Math.min(minY, y)
      maxX = Math.max(maxX, x + w2)
      maxY = Math.max(maxY, y + h2)
    }
    PHOTOS.forEach((ph) => add(p[ph.id].x, p[ph.id].y, ph.s, ph.s))
    LABELS.forEach((l) => add(p[l.id].x, p[l.id].y, 320, 80))
    const pad = 48
    const z = clamp(Math.min((w - pad * 2) / (maxX - minX), (h - pad * 2) / (maxY - minY)), MIN_ZOOM, 1)
    flyTo({ z, x: RULER + (w - (maxX - minX) * z) / 2 - minX * z, y: RULER + (h - (maxY - minY) * z) / 2 - minY * z })
  }, [flyTo])

  const zoomBy = useCallback(
    (factor) => {
      const el = view.current
      const c = camRef.current
      const sx = (el.clientWidth + RULER) / 2
      const sy = (el.clientHeight + RULER) / 2
      const z = clamp(c.z * factor, MIN_ZOOM, MAX_ZOOM)
      flyTo({ z, x: sx - ((sx - c.x) / c.z) * z, y: sy - ((sy - c.y) / c.z) * z })
    },
    [flyTo],
  )

  // Initial camera: the layout fills the width (100% on wide screens)
  useLayoutEffect(() => {
    const el = view.current
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const w = el.clientWidth - RULER
    const z = clamp(w / 1500, MIN_ZOOM, 1)
    setCam({ z, x: RULER + (w - 1440 * z) / 2, y: RULER + 24 })
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Wheel / trackpad: scroll pans, ctrl/⌘ (and pinch) zooms toward the cursor
  useEffect(() => {
    const el = view.current
    const onWheel = (e) => {
      e.preventDefault()
      setHint(false)
      const rect = el.getBoundingClientRect()
      if (e.ctrlKey || e.metaKey) {
        zoomAt(camRef.current.z * Math.exp(-clamp(e.deltaY, -60, 60) * 0.0035), e.clientX - rect.left, e.clientY - rect.top)
      } else {
        const horizontal = e.shiftKey && !e.deltaX
        setCamera((c) => ({ ...c, x: c.x - (horizontal ? e.deltaY : e.deltaX), y: c.y - (horizontal ? 0 : e.deltaY) }))
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [zoomAt, setCamera])

  // Keyboard: space = hand tool, shift+1 = fit, ctrl +/-/0 = zoom
  useEffect(() => {
    const down = (e) => {
      if (e.code === 'Space' && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
        space.current = true
        e.preventDefault()
      }
      if (e.shiftKey && e.code === 'Digit1') {
        e.preventDefault()
        fitAll()
        return
      }
      if (!(e.ctrlKey || e.metaKey)) return
      if (e.key === '=' || e.key === '+') zoomBy(1.25)
      else if (e.key === '-') zoomBy(1 / 1.25)
      else if (e.key === '0') zoomBy(1 / camRef.current.z)
      else return
      e.preventDefault()
    }
    const up = (e) => {
      if (e.code === 'Space') space.current = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [fitAll, zoomBy])

  const local = (e) => {
    const r = view.current.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const startItemDrag = (id) => (e) => {
    // Space held, middle button, or a second finger → let the canvas handle it
    if (e.button !== 0 || space.current || (e.pointerType === 'touch' && touches.current.size > 0)) return
    e.stopPropagation()
    if (e.pointerType === 'touch') touches.current.set(e.pointerId, local(e))
    view.current.setPointerCapture(e.pointerId)
    top.current += 1
    setOrder((o) => ({ ...o, [id]: top.current }))
    gesture.current = { type: 'item', id, sx: e.clientX, sy: e.clientY, ox: posRef.current[id].x, oy: posRef.current[id].y, pid: e.pointerId }
    setDragging(id)
    setHint(false)
  }

  const onDown = (e) => {
    if (e.pointerType === 'touch') {
      touches.current.set(e.pointerId, local(e))
      if (touches.current.size === 2) {
        const [a, b] = [...touches.current.values()]
        gesture.current = null
        setDragging(null)
        setPanning(false)
        pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, cam: camRef.current }
        return
      }
    }
    if (e.button !== 0 && e.button !== 1) return
    e.preventDefault()
    view.current.setPointerCapture(e.pointerId)
    camAnim.current?.stop()
    gesture.current = { type: 'pan', sx: e.clientX, sy: e.clientY, cx: camRef.current.x, cy: camRef.current.y, pid: e.pointerId }
    setPanning(true)
    setHint(false)
  }

  const onMove = (e) => {
    const p = local(e)
    const c = camRef.current
    if (e.pointerType !== 'touch') setPointer({ sx: p.x, sy: p.y, wx: (p.x - c.x) / c.z, wy: (p.y - c.y) / c.z })

    if (e.pointerType === 'touch' && touches.current.has(e.pointerId)) {
      touches.current.set(e.pointerId, p)
      if (touches.current.size === 2 && pinch.current) {
        const [a, b] = [...touches.current.values()]
        const { dist, mx, my, cam: c0 } = pinch.current
        const z = clamp(c0.z * (Math.hypot(a.x - b.x, a.y - b.y) / dist), MIN_ZOOM, MAX_ZOOM)
        const wx = (mx - c0.x) / c0.z
        const wy = (my - c0.y) / c0.z
        setCamera({ z, x: (a.x + b.x) / 2 - wx * z, y: (a.y + b.y) / 2 - wy * z })
        return
      }
    }

    const g = gesture.current
    if (!g || g.pid !== e.pointerId) return
    if (g.type === 'pan') {
      setCamera((cc) => ({ ...cc, x: g.cx + e.clientX - g.sx, y: g.cy + e.clientY - g.sy }))
    } else {
      setPos((ps) => ({ ...ps, [g.id]: { x: g.ox + (e.clientX - g.sx) / c.z, y: g.oy + (e.clientY - g.sy) / c.z } }))
    }
  }

  const onUp = (e) => {
    touches.current.delete(e.pointerId)
    if (touches.current.size < 2) pinch.current = null
    if (gesture.current?.pid === e.pointerId) {
      gesture.current = null
      setDragging(null)
      setPanning(false)
    }
  }

  // Workspace grid: 100px major lines with node dots, 20px minor lines once zoomed in.
  // Built from CSS gradients only; every layer pans and scales with the camera.
  const minorOn = 20 * cam.z >= 12
  const lines = (color) => [`linear-gradient(to right, ${color} 1px, transparent 1px)`, `linear-gradient(to bottom, ${color} 1px, transparent 1px)`]
  const grid = (major, minor, dot) => {
    const node = `radial-gradient(circle at 0.5px 0.5px, ${dot} 1.3px, transparent 1.8px)`
    return {
      backgroundImage: [node, ...lines(major), ...(minorOn ? lines(minor) : [])].join(','),
      backgroundSize: [100, 100, 100, ...(minorOn ? [20, 20] : [])].map((s) => `${s * cam.z}px ${s * cam.z}px`).join(','),
      backgroundPosition: `${cam.x}px ${cam.y}px`,
    }
  }
  const spot = pointer ? `${pointer.sx}px ${pointer.sy}px` : '50% 50%'

  return (
    <div className="h-[calc(100dvh-48px)] overflow-hidden">
      <div
        ref={view}
        className={`relative h-full w-full touch-none overflow-hidden bg-[#0c0e0f] select-none ${panning ? 'cursor-grabbing' : 'cursor-grab'}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => setPointer(null)}
        onAuxClick={(e) => e.preventDefault()}
        style={grid('rgba(236, 232, 226, 0.07)', 'rgba(236, 232, 226, 0.028)', 'rgba(236, 232, 226, 0.22)')}
      >
        {/* Atmosphere — purely decorative, never intercepts the pointer */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {/* soft ambient light from the centre of the workspace */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,rgba(54,197,240,0.07),transparent_70%)]" />
          {/* grid lines light up around the cursor: a brighter copy of the grid, masked to a soft circle */}
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              ...grid('rgba(120, 214, 245, 0.32)', 'rgba(120, 214, 245, 0.14)', 'rgba(150, 225, 250, 0.8)'),
              opacity: pointer ? 1 : 0,
              maskImage: `radial-gradient(circle 240px at ${spot}, #000 0%, transparent 75%)`,
              WebkitMaskImage: `radial-gradient(circle 240px at ${spot}, #000 0%, transparent 75%)`,
            }}
          />
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{ opacity: pointer ? 1 : 0, background: `radial-gradient(circle 320px at ${spot}, rgba(54,197,240,0.06), transparent 70%)` }}
          />
          {/* edges fade into the background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_50%_50%,transparent_55%,rgba(6,7,8,0.88)_100%)]" />
        </div>

        {/* World layer */}
        <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.z})` }}>
          {PHOTOS.map((p, i) => (
            <motion.img
              key={p.id}
              src={img(p.id)}
              alt=""
              draggable={false}
              onPointerDown={startItemDrag(p.id)}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: dragging === p.id ? 1.05 : 1, rotate: dragging === p.id ? 0 : p.r || 0 }}
              whileHover={{ scale: dragging === p.id ? 1.05 : 1.02 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: dragging ? 0 : 0.04 * i }}
              className="absolute cursor-move"
              style={{
                left: pos[p.id].x,
                top: pos[p.id].y,
                width: p.s,
                height: p.s,
                zIndex: order[p.id] || 1,
                filter: dragging === p.id ? 'drop-shadow(0 16px 24px rgba(0,0,0,0.18))' : 'none',
              }}
            />
          ))}
          {LABELS.map((l, i) => (
            <motion.div
              key={l.id}
              onPointerDown={startItemDrag(l.id)}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: dragging === l.id ? 1.08 : 1, rotate: dragging === l.id ? 0 : l.r }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: dragging ? 0 : 0.35 + 0.05 * i }}
              className="t-hand absolute cursor-move px-4 py-5 text-[32px] leading-none whitespace-nowrap"
              style={{ left: pos[l.id].x, top: pos[l.id].y, background: l.bg, zIndex: order[l.id] || 2 }}
            >
              {l.id}
            </motion.div>
          ))}
        </div>

        <Rulers cam={cam} size={size} pointer={pointer} />

        {hint && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="t-mono ty-m14 pointer-events-none absolute bottom-5 left-1/2 z-30 -translate-x-1/2 rounded-md border border-white/15 bg-[#111212] px-3 py-2 whitespace-nowrap text-white max-md:hidden"
          >
            Drag to move around · Ctrl + scroll to zoom
          </motion.p>
        )}

        <Controls
          zoom={cam.z}
          onZoomIn={() => zoomBy(1.25)}
          onZoomOut={() => zoomBy(1 / 1.25)}
          onReset={() => zoomBy(1 / camRef.current.z)}
          onFit={fitAll}
        />
      </div>
    </div>
  )
}
