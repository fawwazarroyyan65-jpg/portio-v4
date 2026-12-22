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

const STEP = 360 / ITEMS.length
const RADIUS = 540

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
    cards.forEach((card, index) => {
      const rawAngle = index * STEP + wheel.current.value
      const normalized = ((((rawAngle + 180) % 360) + 360) % 360) - 180
      const distance = Math.abs(normalized)

      const blur = normalized < -16 ? Math.min(3, Math.abs(normalized + 16) * 0.08) : 0

      card.style.transform = `translate(-50%, -50%) rotateX(${normalized}deg) translateZ(${RADIUS}px) scale(0.65)`
      card.style.opacity = distance < 88 ? String(1 - distance / 140) : '0'
      card.style.filter = blur > 0 ? `blur(${blur.toFixed(1)}px)` : 'none'
      card.style.pointerEvents = distance < 38 ? 'auto' : 'none'
      card.classList.toggle('is-front', distance < 12)
    })
    const index = ((Math.round(-wheel.current.value / STEP) % ITEMS.length) + ITEMS.length) % ITEMS.length
    if (activeIndex.current !== index) {
      activeIndex.current = index
      setActive(index)
      setCategory(index < 5 ? 'works' : 'gallery')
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
        const snapped = Math.round(wheel.current.value / STEP) * STEP
        gsap.to(wheel.current, { value: snapped, duration: 0.22, ease: 'power2.out', onUpdate: renderWheel })
      },
    })
  }, [renderWheel])

  const goToIndex = useCallback((targetIndex) => {
    const currentIndex = -wheel.current.value / STEP
    let diff = (((targetIndex - currentIndex) % ITEMS.length) + ITEMS.length) % ITEMS.length
    if (diff > ITEMS.length / 2) diff -= ITEMS.length
    const targetValue = Math.round(currentIndex + diff) * -STEP
    snapTo(targetValue)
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
    const stage = stageRef.current
    observer.current = Observer.create({
      target: stage,
      type: 'touch,pointer,wheel',
      preventDefault: true,
      tolerance: 4,
      onChangeY: (self) => {
        gsap.killTweensOf(wheel.current)
        wheel.current.value -= self.deltaY * 0.12
        renderWheel()
      },
      onStop: (self) => {
        const momentum = Math.max(-180, Math.min(180, -self.velocityY * 0.16))
        const destination = wheel.current.value + momentum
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

  const openItem = (item) => onOpen({ type: item.type, item })

  return (
    <main className="mobile-rolodex">
      <header
        className="mobile-masthead"
        style={{
          position: 'relative',
          zIndex: 20,
          backgroundColor: 'rgba(244, 241, 234, 0.88)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
        }}
      >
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
          <div className="rolodex-cylinder" aria-hidden="true" />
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
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: '12px',
                  width: '100%',
                  marginTop: '4px',
                }}
              >
                <div
                  className="mobile-card-copy"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    flex: 1,
                    minWidth: 0,
                    textAlign: 'left',
                  }}
                >
                  <span
                    className="eyebrow"
                    style={{
                      lineHeight: 1.35,
                      whiteSpace: 'normal',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {item.type === 'project' ? item.category : item.caption}
                  </span>
                  <span className="font-editorial" style={{ lineHeight: 1.12 }}>
                    {item.title}
                  </span>
                  {item.type === 'project' && (
                    <span
                      className="mobile-card-summary"
                      style={{
                        lineHeight: 1.4,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {item.summary}
                    </span>
                  )}
                </div>
                <span className="mobile-card-open" style={{ position: 'static', flexShrink: 0 }}>
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </button>
          ))}
        </div>

        <aside className="vernier" aria-label={`Item ${String(active + 1).padStart(2, '0')} of 10`}>
          <span className="vernier-current">{String(active + 1).padStart(2, '0')}</span>
          <div className="vernier-ticks">
            {ITEMS.map((item, index) => (
              <button
                type="button"
                key={item.id}
                aria-label={`Go to item ${String(index + 1).padStart(2, '0')}`}
                className={index === active ? 'active' : ''}
                onClick={() => goToIndex(index)}
              />
            ))}
          </div>
          <span className="vernier-total">10</span>
        </aside>
      </section>

      <div className="mobile-item-caption">
        <span className="mono-label">{String(active + 1).padStart(2, '0')} / 10</span>
        <span>{ITEMS[active]?.type === 'project' ? 'DIGITAL OBJECT' : 'PHOTOGRAPHIC PLATE'}</span>
        <span>BEKASI, ID</span>
      </div>

      <nav className="mobile-dock" aria-label="Quick navigation">
        <button className={category === 'works' ? 'active' : ''} onClick={() => { setCategory('works'); goToIndex(0) }}>
          <Layers2 size={16} /><span>Works <i>(5)</i></span>
        </button>
        <button className={category === 'gallery' ? 'active' : ''} onClick={() => { setCategory('gallery'); goToIndex(5) }}>
          <Images size={16} /><span>Gallery <i>(5)</i></span>
        </button>
        <button onClick={() => onOpen({ type: 'about' })}>
          <UserRound size={16} /><span>About</span>
        </button>
      </nav>
      <span className="mobile-dock-footnote">DRAG / SCROLL TO ROTATE <span>·</span> TAP A CARD TO OPEN</span>
    </main>
  )
}