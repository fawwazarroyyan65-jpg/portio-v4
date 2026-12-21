import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, SplitText)

const LINES = ['A little order in the noise.', 'A place for things in progress.']

export default function IntroPreloader({ onComplete }) {
  const curtain = useRef(null)
  const lines = useRef([])
  const finished = useRef(false)
  const [visible, setVisible] = useState(true)

  const finish = () => {
    if (finished.current) return
    finished.current = true
    gsap.to(curtain.current, {
      yPercent: -100,
      duration: 1,
      ease: 'power4.inOut',
      onComplete: () => {
        setVisible(false)
        onComplete()
      },
    })
  }

  useGSAP(
    () => {
      if (!visible) return
      const splits = lines.current.map((line) => SplitText.create(line, { type: 'lines', mask: 'lines' }))
      const timeline = gsap.timeline({ delay: 0.25, onComplete: finish })
      timeline
        .fromTo(splits[0].lines, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' })
        .to(splits[0].lines, { yPercent: -110, duration: 0.65, delay: 0.6, ease: 'power3.in' })
        .fromTo(splits[1].lines, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' }, '<0.12')
        .to(splits[1].lines, { yPercent: -110, duration: 0.65, delay: 0.65, ease: 'power3.in' })
      return () => {
        timeline.kill()
        splits.forEach((split) => split.revert())
      }
    },
    { scope: curtain, dependencies: [visible], revertOnUpdate: true },
  )

  if (!visible) return null

  return (
    <div className="intro-curtain" ref={curtain} aria-label="Portfolio introduction">
      <div className="intro-corner intro-corner-top">
        <span>F.A.</span>
        <span>PERSONAL ARCHIVE · 2025—26</span>
      </div>
      <div className="intro-copy">
        {LINES.map((line, index) => (
          <p key={line} ref={(element) => { lines.current[index] = element }}>
            {line}
          </p>
        ))}
      </div>
      <div className="intro-corner intro-corner-bottom">
        <span>MUHAMMAD FAWWAZ ARRAYYAN</span>
        <button type="button" onClick={finish}>Skip intro <span aria-hidden="true">↗</span></button>
      </div>
    </div>
  )
}
