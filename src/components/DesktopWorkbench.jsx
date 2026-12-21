import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { ArrowDownLeft, ArrowUpRight, Compass, Eraser, Minus, Pencil, Plus, RotateCcw } from 'lucide-react'
import { GALLERY, PROFILE, PROJECTS } from '../data/portfolioData'

gsap.registerPlugin(Draggable, InertiaPlugin)

const INITIAL_POSITIONS = {
  identity: { x: 70, y: 170 },
  contact: { x: 1650, y: 100 },
}

const CONNECTIONS = [
  ...PROJECTS.map((item) => ({ key: item.id, kind: 'work' })),
  ...GALLERY.map((item) => ({ key: item.id, kind: 'gallery' })),
  { key: 'contact', kind: 'work' },
]

function CardHeader({ label, index }) {
  return <div className="card-header"><span>{label}</span><span>{index}</span></div>
}

export default function DesktopWorkbench({ onOpen }) {
  const viewportRef = useRef(null)
  const lampOverlayRef = useRef(null)
  const sketchCanvasRef = useRef(null)
  const draggableInstances = useRef([])
  const tiltQuickTos = useRef(new Map())
  const cardShadows = useRef(new Map())
  const lampShadowQuickTos = useRef(new Map())
  const cardRefs = useRef(new Map())
  const pathRefs = useRef(new Map())
  const pinRefs = useRef(new Map())
  const panOrigin = useRef(null)
  const sketchPointer = useRef(null)
  const pinClick = useRef({ key: null, count: 0, lastAt: 0 })
  const gravityActive = useRef(false)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(0.78)
  const [isSketching, setIsSketching] = useState(false)
  const [isRedInk, setIsRedInk] = useState(false)
  const [isLampMode, setIsLampMode] = useState(false)
  const [fallenCards, setFallenCards] = useState(() => new Set())
  const [showPickup, setShowPickup] = useState(false)
  const viewState = useRef({ pan, zoom })

  useLayoutEffect(() => {
    viewState.current = { pan, zoom }
  }, [pan, zoom])

  const syncAllThreads = useCallback(() => {
    const getPinAnchor = (key) => {
      const element = cardRefs.current.get(key)
      if (!element) return null

      const x = Number.parseFloat(gsap.getProperty(element, 'x')) || 0
      const y = Number.parseFloat(gsap.getProperty(element, 'y')) || 0
      return {
        x: element.offsetLeft + element.offsetWidth / 2 + x,
        y: element.offsetTop + element.offsetHeight / 2 + y - element.offsetHeight / 2 + 10,
      }
    }

    const origin = getPinAnchor('identity')
    if (!origin) return

    CONNECTIONS.forEach(({ key }) => {
      const refs = pathRefs.current.get(key)
      const pins = pinRefs.current.get(key)
      const end = getPinAnchor(key)
      if (!refs || !pins || !end) return

      const dx = end.x - origin.x
      const dy = end.y - origin.y
      const dist = Math.hypot(dx, dy)
      const sag = Math.min(95, Math.max(24, dist * 0.18))
      const cp1 = { x: origin.x + dx * 0.28, y: origin.y + dy * 0.15 + sag }
      const cp2 = { x: end.x - dx * 0.28, y: end.y - dy * 0.15 + sag }
      const d = `M ${origin.x} ${origin.y} C ${cp1.x} ${cp1.y}, ${cp2.x} ${cp2.y}, ${end.x} ${end.y}`

      refs.shadow.setAttribute('d', d)
      refs.path.setAttribute('d', d)
      pins.startPin.setAttribute('cx', origin.x)
      pins.startPin.setAttribute('cy', origin.y)
      pins.endPin.setAttribute('cx', end.x)
      pins.endPin.setAttribute('cy', end.y)
    })
  }, [])

  const triggerGravityDrop = useCallback((pinKey) => {
    if (gravityActive.current) return

    gravityActive.current = true
    draggableInstances.current.forEach((instance) => instance.disable())
    const droppedKeys = pinKey === 'identity'
      ? CONNECTIONS.map(({ key }) => key)
      : [pinKey]
    const cards = droppedKeys.map((key) => cardRefs.current.get(key)).filter(Boolean)

    setFallenCards(new Set(droppedKeys))
    setShowPickup(false)

    const viewportBounds = viewportRef.current.getBoundingClientRect()
    const zoomFactor = viewState.current.zoom
    cards.forEach((card, index) => {
      const cardBounds = card.getBoundingClientRect()
      const currentY = Number.parseFloat(gsap.getProperty(card, 'y')) || 0
      const fallDistance = (viewportBounds.bottom - cardBounds.top + cardBounds.height + 100) / zoomFactor
      const baseRotation = Number(card.dataset.baseRotation) || 0
      gsap.killTweensOf(card)
      gsap.to(card, {
        y: currentY + fallDistance,
        rotation: baseRotation + gsap.utils.random(-9, 9),
        duration: 1.15,
        delay: index * 0.045,
        ease: 'bounce.out',
        onUpdate: syncAllThreads,
        onComplete: () => {
          if (index === cards.length - 1) setShowPickup(true)
        },
      })
    })
  }, [syncAllThreads])

  const handlePinClick = (event, pinKey) => {
    event.stopPropagation()
    if (isSketching || gravityActive.current) return

    const now = Date.now()
    const previous = pinClick.current
    const count = previous.key === pinKey && now - previous.lastAt < 650
      ? previous.count + 1
      : 1
    pinClick.current = { key: pinKey, count, lastAt: now }
    if (count >= 3) {
      pinClick.current = { key: null, count: 0, lastAt: 0 }
      triggerGravityDrop(pinKey)
    }
  }

  const pickUpCards = () => {
    const cards = [...fallenCards].map((key) => cardRefs.current.get(key)).filter(Boolean)
    if (!cards.length) {
      gravityActive.current = false
      setFallenCards(new Set())
      setShowPickup(false)
      return
    }

    cards.forEach((card, index) => {
      gsap.killTweensOf(card)
      gsap.to(card, {
        x: 0,
        y: 0,
        rotation: Number(card.dataset.baseRotation) || 0,
        scale: 1,
        boxShadow: cardShadows.current.get(card),
        duration: 0.8,
        delay: index * 0.035,
        ease: 'power3.out',
        onUpdate: syncAllThreads,
        onComplete: () => {
          if (index === cards.length - 1) {
            gravityActive.current = false
            setFallenCards(new Set())
            setShowPickup(false)
          }
        },
      })
    })
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target
      if (target instanceof HTMLElement && target.matches('input, textarea, [contenteditable="true"]')) return
      if (event.key.toLowerCase() === 'l') setIsLampMode((active) => !active)
      if (event.key === 'Escape') setIsLampMode(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const overlay = lampOverlayRef.current
    const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const updateLamp = () => {
      const bounds = overlay.getBoundingClientRect()
      overlay.style.setProperty('--lamp-x', `${position.x - bounds.left}px`)
      overlay.style.setProperty('--lamp-y', `${position.y - bounds.top}px`)
    }
    const moveLampX = gsap.quickTo(position, 'x', { duration: 0.22, ease: 'power2.out', onUpdate: updateLamp })
    const moveLampY = gsap.quickTo(position, 'y', { duration: 0.22, ease: 'power2.out', onUpdate: updateLamp })
    const pointerMove = (event) => {
      moveLampX(event.clientX)
      moveLampY(event.clientY)

      cardRefs.current.forEach((card) => {
        const quickTos = lampShadowQuickTos.current.get(card)
        if (!quickTos) return
        const bounds = card.getBoundingClientRect()
        const dx = bounds.left + bounds.width / 2 - event.clientX
        const dy = bounds.top + bounds.height / 2 - event.clientY
        const distance = Math.max(1, Math.hypot(dx, dy))
        const force = Math.min(24, 10 + distance * 0.018) / distance
        quickTos.x(dx * force)
        quickTos.y(dy * force)
      })
    }

    updateLamp()
    window.addEventListener('pointermove', pointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', pointerMove)
      gsap.killTweensOf(position)
    }
  }, [])

  useLayoutEffect(() => {
    const cards = viewportRef.current.querySelectorAll('.draggable-card')
    const quickToMap = tiltQuickTos.current
    const shadowMap = cardShadows.current
    const lampShadowMap = lampShadowQuickTos.current
    cards.forEach((card) => {
      const baseRotation = Number(card.dataset.baseRotation) || 0
      card.dataset.baseRotation = String(baseRotation)
      shadowMap.set(card, getComputedStyle(card).boxShadow)
      gsap.set(card, { rotation: baseRotation, transformOrigin: '50% 50%' })
      quickToMap.set(card, gsap.quickTo(card, 'rotation', {
        duration: 0.12,
        ease: 'power2.out',
      }))
      const shadowOffset = { x: 0, y: 0 }
      const setShadowOffset = () => {
        card.style.setProperty('--lamp-shadow-x', `${shadowOffset.x}px`)
        card.style.setProperty('--lamp-shadow-y', `${shadowOffset.y}px`)
      }
      lampShadowMap.set(card, {
        x: gsap.quickTo(shadowOffset, 'x', { duration: 0.2, ease: 'power2.out', onUpdate: setShadowOffset }),
        y: gsap.quickTo(shadowOffset, 'y', { duration: 0.2, ease: 'power2.out', onUpdate: setShadowOffset }),
      })
    })

    const lowerCard = (card) => {
      gsap.to(card, {
        scale: 1,
        rotation: Number(card.dataset.baseRotation) || 0,
        boxShadow: cardShadows.current.get(card),
        duration: 0.45,
        ease: 'power3.out',
        onComplete: () => gsap.set(card, { zIndex: '' }),
      })
    }

    const instances = Draggable.create(cards, {
      type: 'x,y',
      inertia: true,
      onPress() {
        gsap.killTweensOf(this.target)
        gsap.set(this.target, { zIndex: 100 })
        gsap.to(this.target, {
          scale: 1.035,
          boxShadow: '0 28px 58px rgba(24, 24, 27, 0.24)',
          duration: 0.2,
          ease: 'power2.out',
        })
      },
      onDrag() {
        const rotation = gsap.utils.clamp(-5, 5, InertiaPlugin.getVelocity(this.target, 'x') * 0.003)
        tiltQuickTos.current.get(this.target)?.(Number(this.target.dataset.baseRotation || 0) + rotation)
        syncAllThreads()
      },
      onThrowUpdate: syncAllThreads,
      onRelease() {
        if (!this.isThrowing) lowerCard(this.target)
      },
      onThrowComplete() {
        syncAllThreads()
        lowerCard(this.target)
      },
    })
    draggableInstances.current = instances
    const resizeObserver = new ResizeObserver(syncAllThreads)
    resizeObserver.observe(viewportRef.current)
    cards.forEach((card) => resizeObserver.observe(card))
    window.addEventListener('resize', syncAllThreads)
    syncAllThreads()
    return () => {
      instances.forEach((instance) => instance.kill())
      draggableInstances.current = []
      quickToMap.clear()
      shadowMap.clear()
      lampShadowMap.clear()
      resizeObserver.disconnect()
      window.removeEventListener('resize', syncAllThreads)
    }
  }, [syncAllThreads])

  useEffect(() => {
    draggableInstances.current.forEach((instance) => {
      if (isSketching || fallenCards.size > 0) instance.disable()
      else instance.enable()
    })
    if (isSketching) panOrigin.current = null
  }, [isSketching, fallenCards])

  useLayoutEffect(() => {
    const canvas = sketchCanvasRef.current
    const context = canvas.getContext('2d')
    const pixelRatio = 2
    canvas.width = 2400 * pixelRatio
    canvas.height = 1600 * pixelRatio
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.lineWidth = 1.4
  }, [])

  const getSketchPoint = (event) => {
    const canvas = sketchCanvasRef.current
    const bounds = canvas.getBoundingClientRect()
    return {
      x: (event.clientX - bounds.left) * (canvas.width / 2 / bounds.width),
      y: (event.clientY - bounds.top) * (canvas.height / 2 / bounds.height),
    }
  }

  const startSketch = (event) => {
    if (!isSketching || event.button !== 0) return
    const canvas = sketchCanvasRef.current
    gsap.killTweensOf(canvas)
    gsap.set(canvas, { opacity: 1 })
    const point = getSketchPoint(event)
    const context = canvas.getContext('2d')
    context.beginPath()
    context.moveTo(point.x, point.y)
    context.strokeStyle = isRedInk ? '#DC2626' : 'rgba(24, 24, 27, 0.55)'
    sketchPointer.current = point
    canvas.setPointerCapture(event.pointerId)
    event.preventDefault()
  }

  const drawSketch = (event) => {
    if (!sketchPointer.current) return
    const canvas = sketchCanvasRef.current
    const context = canvas.getContext('2d')
    const point = getSketchPoint(event)
    const midpoint = {
      x: (sketchPointer.current.x + point.x) / 2,
      y: (sketchPointer.current.y + point.y) / 2,
    }
    context.quadraticCurveTo(sketchPointer.current.x, sketchPointer.current.y, midpoint.x, midpoint.y)
    context.stroke()
    sketchPointer.current = point
  }

  const stopSketch = () => {
    sketchPointer.current = null
  }

  const clearInk = () => {
    const canvas = sketchCanvasRef.current
    const context = canvas.getContext('2d')
    gsap.killTweensOf(canvas)
    gsap.to(canvas, {
      opacity: 0,
      duration: 0.32,
      ease: 'power2.out',
      onComplete: () => {
        context.clearRect(0, 0, canvas.width / 2, canvas.height / 2)
        gsap.set(canvas, { opacity: 1 })
      },
    })
  }

  const startPan = (event) => {
    if (isSketching) return
    if (event.button !== 0 || !['workbench-viewport', 'workbench-surface'].includes(event.target.className)) return
    panOrigin.current = { pointerX: event.clientX, pointerY: event.clientY, panX: pan.x, panY: pan.y }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const movePan = (event) => {
    if (!panOrigin.current) return
    const next = {
      x: panOrigin.current.panX + event.clientX - panOrigin.current.pointerX,
      y: panOrigin.current.panY + event.clientY - panOrigin.current.pointerY,
    }
    setPan(next)
  }

  const stopPan = () => { panOrigin.current = null }

  const zoomAt = useCallback((event, amount) => {
    const { pan: currentPan, zoom: currentZoom } = viewState.current
    const rect = viewportRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const nextZoom = Math.min(1.45, Math.max(0.42, currentZoom + amount))
    setPan({
      x: x - ((x - currentPan.x) / currentZoom) * nextZoom,
      y: y - ((y - currentPan.y) / currentZoom) * nextZoom,
    })
    setZoom(nextZoom)
  }, [])

  const handleWheel = useCallback((event) => {
    if (!event.ctrlKey && Math.abs(event.deltaY) < Math.abs(event.deltaX)) return
    event.preventDefault()
    zoomAt(event, event.deltaY < 0 ? 0.06 : -0.06)
  }, [zoomAt])

  useEffect(() => {
    const viewport = viewportRef.current
    viewport.addEventListener('wheel', handleWheel, { passive: false })
    return () => viewport.removeEventListener('wheel', handleWheel)
  }, [handleWheel])

  const resetLayout = () => {
    if (gravityActive.current) {
      pickUpCards()
      setPan({ x: 0, y: 0 })
      setZoom(0.78)
      return
    }

    viewportRef.current.querySelectorAll('.draggable-card').forEach((card) => {
      gsap.killTweensOf(card)
      gsap.to(card, {
        x: 0,
        y: 0,
        rotation: Number(card.dataset.baseRotation) || 0,
        scale: 1,
        boxShadow: cardShadows.current.get(card),
        duration: 0.55,
        ease: 'power3.out',
        onUpdate: syncAllThreads,
        onComplete: () => gsap.set(card, { zIndex: '' }),
      })
    })
    setPan({ x: 0, y: 0 })
    setZoom(0.78)
    syncAllThreads()
  }

  return (
    <main className={`desktop-workbench${isLampMode ? ' lamp-mode' : ''}`}>
      <header className="desktop-masthead">
        <a className="wordmark" href="#top" aria-label="Fawwaz workbench home">F<span>.</span>A<span>.</span></a>
        <div className="masthead-title">
          <span className="mono-label">PERSONAL ARCHIVE / 2025—26</span>
          <span>Spatial editorial workbench</span>
        </div>
        <div className="masthead-right"><span className="status-dot" /> AVAILABLE FOR SELECT WORK</div>
      </header>

      <div className="workbench-legend">
        <span><i className="legend-line" /> PROJECT FLOW</span>
        <span><i className="legend-line legend-gallery" /> FIELD NOTES</span>
      </div>
      <div className="workbench-hint"><Compass size={14} /> DRAG TO EXPLORE <span>·</span> SCROLL TO ZOOM</div>

      <div
        ref={viewportRef}
        className="workbench-viewport"
        onPointerDown={startPan}
        onPointerMove={movePan}
        onPointerUp={stopPan}
        onPointerCancel={stopPan}
      >
        <div
          className="workbench-surface"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
        >
          <svg className="connector-layer" aria-hidden="true">
            {CONNECTIONS.map(({ key, kind }) => (
              <g
                key={key}
                className={fallenCards.has(key) ? 'is-cut' : ''}
                ref={(node) => {
                  if (node) {
                    const [shadow, path] = node.querySelectorAll('path')
                    pathRefs.current.set(key, { shadow, path })
                  } else pathRefs.current.delete(key)
                }}
              >
                <path
                  className="thread-shadow"
                  transform="translate(0, 4)"
                  stroke="rgba(24, 24, 27, 0.06)"
                />
                <path className={kind === 'gallery' ? 'thread-gallery' : 'thread-project'} />
              </g>
            ))}
          </svg>
          <svg className="pin-layer" aria-label="Connector pins">
            {CONNECTIONS.map(({ key, kind }) => {
              const isCut = fallenCards.has(key)
              return (
                <g
                  key={key}
                  className={isCut || fallenCards.has('identity') ? 'is-cut' : ''}
                  ref={(node) => {
                    if (node) {
                      const [startPin, endPin] = node.querySelectorAll('circle')
                      pinRefs.current.set(key, { startPin, endPin })
                    } else pinRefs.current.delete(key)
                  }}
                >
                  <circle
                    className={kind === 'gallery' ? 'thread-pin thread-pin-gallery' : 'thread-pin'}
                    r="5.5"
                    onPointerDownCapture={(event) => event.stopPropagation()}
                    onClick={(event) => handlePinClick(event, 'identity')}
                  />
                  <circle
                    className={kind === 'gallery' ? 'thread-pin thread-pin-gallery' : 'thread-pin'}
                    r="5.5"
                    onPointerDownCapture={(event) => event.stopPropagation()}
                    onClick={(event) => handlePinClick(event, key)}
                  />
                </g>
              )
            })}
          </svg>
          <canvas
            ref={sketchCanvasRef}
            className={`sketch-canvas${isSketching ? ' is-active' : ''}`}
            onPointerDown={startSketch}
            onPointerMove={drawSketch}
            onPointerUp={stopSketch}
            onPointerCancel={stopSketch}
            aria-label="Pencil sketch surface"
          />

          <article
            ref={(element) => {
              if (element) cardRefs.current.set('identity', element)
              else cardRefs.current.delete('identity')
            }}
            className="draggable-card identity-card"
            data-key="identity"
            style={{ left: INITIAL_POSITIONS.identity.x, top: INITIAL_POSITIONS.identity.y }}
          >
            <CardHeader label="IDENTITY / 01" index="PORTFOLIO" />
            <span className="mono-label identity-kicker">INDEPENDENT BY DEFAULT</span>
            <h1 className="font-editorial">Muhammad<br />Fawwaz<br /><em>Arrayyan.</em></h1>
            <p className="identity-role">{PROFILE.role}<br />{PROFILE.location}</p>
            <div className="identity-stacks">{PROFILE.stack.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}</div>
            <button className="card-action" onClick={() => onOpen({ type: 'about' })}>ABOUT & CONTACT <ArrowUpRight size={14} /></button>
          </article>

          {PROJECTS.map((project) => (
            <button
              type="button"
              className={`draggable-card project-card project-${project.accent}`}
              ref={(element) => {
                if (element) cardRefs.current.set(project.id, element)
                else cardRefs.current.delete(project.id)
              }}
              data-key={project.id}
              key={project.id}
              style={{ left: project.pos.x, top: project.pos.y }}
              onClick={() => onOpen({ type: 'project', item: project })}
            >
              <CardHeader label={`CASE STUDY / ${project.number}`} index={project.year} />
              <div className="project-preview">
                <img src={project.image} alt="" draggable="false" />
                <span className="preview-index">{project.number}</span>
                <ArrowUpRight className="preview-arrow" size={17} />
              </div>
              <span className="eyebrow">{project.category}</span>
              <span className="project-title font-editorial">{project.title}</span>
              <span className="project-summary">{project.summary}</span>
              <span className="project-stack">{project.stack.slice(0, 3).join(' · ')}</span>
            </button>
          ))}

          {GALLERY.map((photo) => {
            const [ratioWidth, ratioHeight] = photo.ratio.split('/').map(Number)
            const cardWidth = Math.min(340, Math.max(220, (ratioWidth / ratioHeight) * 330))

            return (
              <button
                type="button"
                className="draggable-card gallery-card"
                ref={(element) => {
                  if (element) cardRefs.current.set(photo.id, element)
                  else cardRefs.current.delete(photo.id)
                }}
                data-key={photo.id}
                key={photo.id}
                style={{
                  left: photo.pos.x,
                  top: photo.pos.y,
                  width: cardWidth,
                }}
                data-base-rotation={photo.tilt}
                onClick={() => onOpen({ type: 'photo', item: photo })}
              >
                <div className={`gallery-photo${photo.ratio === '16 / 9' ? ' gallery-photo-landscape' : ''}`}>
                  <img src={photo.image} alt="" draggable="false" />
                  <span className="gallery-plate">{photo.plate}</span>
                </div>
                <div className="gallery-caption"><span>{photo.title}</span><span>↗</span></div>
                <span className="gallery-subcaption">{photo.caption}</span>
              </button>
            )
          })}

          <button
            type="button"
            className="draggable-card contact-card"
            ref={(element) => {
              if (element) cardRefs.current.set('contact', element)
              else cardRefs.current.delete('contact')
            }}
            data-key="contact"
            style={{ left: INITIAL_POSITIONS.contact.x, top: INITIAL_POSITIONS.contact.y }}
            onClick={() => onOpen({ type: 'about' })}
          >
            <CardHeader label="OPEN CHANNEL" index="12 / 12" />
            <ArrowDownLeft size={24} strokeWidth={1.2} />
            <span className="font-editorial">Have a good<br /><em>one in mind?</em></span>
            <span>Let's make it real. <ArrowUpRight size={13} /></span>
          </button>
        </div>
      </div>
      <div
        ref={lampOverlayRef}
        className={`desk-lamp-overlay${isLampMode ? ' active' : ''}`}
        aria-hidden="true"
      />
      {showPickup && (
        <button className="gravity-pickup" onClick={pickUpCards}>
          Oops, pick them up
        </button>
      )}

      <footer className="workbench-hud">
        <button className="hud-reset" onClick={resetLayout}><RotateCcw size={13} /> RESET LAYOUT</button>
        <div className="hud-sketch-tools">
          <button
            className={`hud-sketch-toggle${isSketching ? ' active' : ''}`}
            onClick={() => setIsSketching((active) => !active)}
            aria-pressed={isSketching}
          >
            <Pencil size={14} /> {isSketching ? 'DONE' : 'SKETCH'}
          </button>
          <button
            className={`hud-ink-color${isRedInk ? ' red' : ''}`}
            onClick={() => setIsRedInk((red) => !red)}
            aria-label={`Switch to ${isRedInk ? 'graphite' : 'red'} ink`}
            title={`Switch to ${isRedInk ? 'graphite' : 'red'} ink`}
          >
            <span />
          </button>
          <button className="hud-clear-ink" onClick={clearInk} aria-label="Clear Ink">
            <Eraser size={13} /> CLEAR INK
          </button>
        </div>
        <div className="hud-zoom">
          <button aria-label="Zoom out" onClick={() => zoomAt({ clientX: window.innerWidth / 2, clientY: window.innerHeight / 2 }, -0.08)}><Minus size={14} /></button>
          <span>{Math.round(zoom * 100)}%</span>
          <button aria-label="Zoom in" onClick={() => zoomAt({ clientX: window.innerWidth / 2, clientY: window.innerHeight / 2 }, 0.08)}><Plus size={14} /></button>
        </div>
        <div className="hud-coordinates">X <span>{Math.round(pan.x)}</span> <b>·</b> Y <span>{Math.round(pan.y)}</span></div>
        <div className="hud-count">12 OBJECTS <span>—</span> 01 DESK</div>
      </footer>
    </main>
  )
}
