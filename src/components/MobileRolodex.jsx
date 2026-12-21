import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Observer } from 'gsap/Observer'
import { ArrowUpRight, Clock3, Layers2, Images, UserRound } from 'lucide-react'
import { GALLERY, PROFILE, PROJECTS } from '../data/portfolioData'

gsap.registerPlugin(Observer)

const ITEMS = [
  ...PROJECTS.map((item) => ({ ...item, type: 'project' })),
  ...GALLERY.map((item) => ({ ...item, type: 'photo' })),
]

const TOTAL = ITEMS.length
const GALLERY_START = PROJECTS.length
// Angular unit per card; keeps the accumulator/snapping math while the visual
// layout below turns each wrapped offset into a tidy stacked-card deck.
const STEP = 360 / TOTAL
const GAP_Y = 30 // vertical step between stacked cards
const DEPTH = 40 // how far each card recedes behind the active one
const TILT = 4 // subtle rotateX per step
const BASE_SCALE = 0.9

// Signed distance from the "floating" active index to a card, always resolved
// along the shortest path around the ring (range -TOTAL/2 .. TOTAL/2).
function getCircularOffset(index, activeFloat, total) {
  let diff = (index - activeFloat) % total
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

const pad = (value) => String(value).padStart(2, '0')

export default function MobileRolodex({ onOpen }) {
  const stageRef = useRef(null)
  const wheel = useRef({ value: 0 })
  const observer = useRef(null)
  const activeIndex = useRef(-1)
  const [active, setActive] = useState(0)
  const [time, setTime] = useState('')
  const [category, setCategory] = useState('works')

  const renderWheel = useCallback(() => {
    const cards = stageRef.current?.querySelectorAll('.mobile-card') || []
    // wheel.value is intentionally unbounded: the offset wraps it back into the
    // ring, so the rotation keeps spinning forever without ever hitting a limit.
    const activeFloat = -wheel.current.value / STEP
    cards.forEach((card, index) => {
      const offset = getCircularOffset(index, activeFloat, TOTAL)
      const abs = Math.abs(offset)
      const scale = Math.max(0.72, BASE_SCALE - abs * 0.03)
      card.style.transform =
        `translate(-50%, -50%) translate3d(0, ${offset * GAP_Y}px, ${-abs * DEPTH}px) rotateX(${offset * TILT}deg) scale(${scale})`
      card.style.opacity = abs < 3.4 ? String(Math.max(0, 1 - abs * 0.16)) : '0'
      card.style.pointerEvents = abs < 0.5 ? 'auto' : 'none'
      card.classList.toggle('is-front', abs < 0.5)
    })
    const next = ((Math.round(activeFloat) % TOTAL) + TOTAL) % TOTAL
    if (activeIndex.current !== next) {
      activeIndex.current = next
      setActive(next)
      setCategory(next < GALLERY_START ? 'works' : 'gallery')
    }
  }, [])

  const snapTo = useCallback((value) => {
    gsap.killTweensOf(wheel.current)
    gsap.to(wheel.current, {
      value,
      duration: 0.72,
      ease: 'power3.out',
      onUpdate: renderWheel,
      onComplete: () => {
        const settled = Math.round(wheel.current.value / STEP) * STEP
        gsap.to(wheel.current, { value: settled, duration: 0.22, ease: 'power2.out', onUpdate: renderWheel })
      },
    })
  }, [renderWheel])

  // Rotate to a specific card by the shortest arc (used by the vernier + dock).
  const rotateToIndex = useCallback((index) => {
    const currentFloat = -wheel.current.value / STEP
    const offset = getCircularOffset(index, currentFloat, TOTAL)
    snapTo(-(currentFloat + offset) * STEP)
  }, [snapTo])

  // Step one card forward/back, wrapping seamlessly (used by the arrow keys).
  const rotateByStep = useCallback((steps) => {
    const currentFloat = -wheel.current.value / STEP
    snapTo(-(Math.round(currentFloat) + steps) * STEP)
  }, [snapTo])

  useEffect(() => {
    const motion = wheel.current
    const updateTime = () => {
      setTime(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date()))
    }
    updateTime()
    const clock = window.setInterval(updateTime, 60_000)
    observer.current = Observer.create({
      target: stageRef.current,
      type: 'touch,pointer,wheel',
      preventDefault: true,
      tolerance: 4,
      onChangeY: (self) => {
        gsap.killTweensOf(wheel.current)
        wheel.current.value -= self.deltaY * 0.12
        renderWheel()
      },
      onStop: (self) => {
        const destination = wheel.current.value - self.velocityY * 0.16
        snapTo(Math.round(destination / STEP) * STEP)
      },
    })
    renderWheel()
    return () => {
      window.clearInterval(clock)
      observer.current?.kill()
      gsap.killTweensOf(motion)
    }
  }, [renderWheel, snapTo])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault()
        rotateByStep(1)
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault()
        rotateByStep(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [rotateByStep])

  const openItem = (item) => onOpen({ type: item.type, item })

  return (
    <main className="mobile-rolodex">
      <header className="mobile-masthead">
        <div className="mobile-masthead-top">
          <a className="wordmark" href="#top">F<span>.</span>A<span>.</span></a>
          <span className="mono-label">PERSONAL ARCHIVE / 25—26</span>
          <div className="mobile-clock"><Clock3 size={12} /> {time} WIB</div>
        </div>
        <h1 className="font-editorial">Muhammad Fawwaz<br /><em>Arrayyan.</em></h1>
        <div className="mobile-subline">
          <span>{PROFILE.role} <i>·</i> {PROFILE.location}</span>
          <span><i className="status-dot" /> OPEN TO WORK</span>
        </div>
        <div className="mobile-rule-label"><span>SELECTED WORK & FIELD NOTES</span><span>SCROLL TO BROWSE ↓</span></div>
      </header>

      <section className="rolodex-zone" aria-label="Portfolio work carousel">
        <div className="rolodex-stage" ref={stageRef}>
          {ITEMS.map((item) => (
            <button
              type="button"
              className={`mobile-card ${item.type === 'photo' ? 'mobile-photo-card' : 'mobile-project-card'}`}
              style={item.type === 'photo' ? { '--photo-ratio': item.ratio } : undefined}
              key={item.id}
              onClick={() => openItem(item)}
              aria-label={`Open ${item.title}`}
            >
              <span className="mono-label">{item.type === 'project' ? `CASE STUDY / ${item.number}` : `${item.plate} / FIELD NOTES`}</span>
              <div className="mobile-card-image"><img src={item.image} alt="" draggable="false" /></div>
              <div className="mobile-card-copy">
                <span className="eyebrow">{item.type === 'project' ? item.category : item.caption}</span>
                <span className="font-editorial">{item.title}</span>
                {item.type === 'project' && <span className="mobile-card-summary">{item.summary}</span>}
              </div>
              <span className="mobile-card-open"><ArrowUpRight size={17} /></span>
            </button>
          ))}
        </div>

        <aside className="vernier" aria-label={`Item ${pad(active + 1)} of ${TOTAL}`}>
          <span className="vernier-current">{pad(active + 1)}</span>
          <div className="vernier-ticks">
            {ITEMS.map((item, index) => (
              <button
                type="button"
                key={item.id}
                aria-label={`Go to item ${pad(index + 1)}`}
                className={index === active ? 'active' : ''}
                onClick={() => rotateToIndex(index)}
              />
            ))}
          </div>
          <span className="vernier-total">{TOTAL}</span>
        </aside>
      </section>

      <div className="mobile-item-caption">
        <span className="mono-label">{pad(active + 1)} / {TOTAL}</span>
        <span>{ITEMS[active]?.type === 'project' ? 'DIGITAL OBJECT' : 'PHOTOGRAPHIC PLATE'}</span>
        <span>BEKASI, ID</span>
      </div>

      <nav className="mobile-dock" aria-label="Quick navigation">
        <button className={category === 'works' ? 'active' : ''} onClick={() => { setCategory('works'); rotateToIndex(0) }}>
          <Layers2 size={16} /><span>Works <i>({PROJECTS.length})</i></span>
        </button>
        <button className={category === 'gallery' ? 'active' : ''} onClick={() => { setCategory('gallery'); rotateToIndex(GALLERY_START) }}>
          <Images size={16} /><span>Gallery <i>({GALLERY.length})</i></span>
        </button>
        <button onClick={() => onOpen({ type: 'about' })}>
          <UserRound size={16} /><span>About</span>
        </button>
      </nav>
      <span className="mobile-dock-footnote">DRAG / SCROLL TO ROTATE <span>·</span> TAP A CARD TO OPEN</span>
    </main>
  )
}
