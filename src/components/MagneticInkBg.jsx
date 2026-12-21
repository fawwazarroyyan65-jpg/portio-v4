import { useEffect, useRef } from 'react'

export default function MagneticInkBg() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const pointer = { x: -1000, y: -1000 }
    let width = 0
    let height = 0
    let frame = 0

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const move = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      for (let y = 18; y < height; y += 28) {
        for (let x = 14; x < width; x += 28) {
          const dx = pointer.x - x
          const dy = pointer.y - y
          const distance = Math.sqrt(dx * dx + dy * dy)
          const influence = Math.max(0, 1 - distance / 140)
          const pull = influence * 8
          const radius = 0.8 + influence * 1.15
          context.beginPath()
          context.arc(x + dx * influence * 0.06, y + dy * influence * 0.06, radius, 0, Math.PI * 2)
          context.fillStyle = `rgba(24, 24, 27, ${0.1 + influence * 0.28})`
          context.fill()
          if (pull > 0) {
            context.beginPath()
            context.moveTo(x, y)
            context.lineTo(x + dx * 0.018, y + dy * 0.018)
            context.strokeStyle = `rgba(220, 38, 38, ${influence * 0.12})`
            context.lineWidth = 0.6
            context.stroke()
          }
        }
      }
      frame = window.requestAnimationFrame(draw)
    }

    resize()
    frame = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas className="ink-canvas" ref={canvasRef} aria-hidden="true" />
}
