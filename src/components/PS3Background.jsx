import { useEffect, useRef } from 'react'

const WAVE = {
  yRatio: 0.5,
  halfThickness: 0.062,
  speed: 0.13,
  speed2: 0.088,
  wavelength: 1.35,
  wavelength2: 2.15,
  wavelength3: 3.4,
  amplitude: 0.05,
  amplitude2: 0.022,
  amplitude3: 0.01,
  bottomPhase: 1.55,
}

const INTERNAL_STRANDS = 9

function edgeY(x, width, height, time, edge) {
  const wl1 = width * WAVE.wavelength
  const wl2 = width * WAVE.wavelength2
  const wl3 = width * WAVE.wavelength3
  const base = height * WAVE.yRatio
  const offset = edge === 'top' ? -height * WAVE.halfThickness : height * WAVE.halfThickness
  const phase = edge === 'top' ? 0 : WAVE.bottomPhase
  const t = time * WAVE.speed
  const t2 = time * WAVE.speed2

  return (
    base +
    offset +
    Math.sin((x / wl1) * Math.PI * 2 + t + phase) * height * WAVE.amplitude +
    Math.sin((x / wl2) * Math.PI * 2 - t2 + phase * 0.65) * height * WAVE.amplitude2 +
    Math.sin((x / wl3) * Math.PI * 2 + t * 0.55 + phase * 0.4) * height * WAVE.amplitude3
  )
}

function strandY(x, width, height, time, ratio) {
  const top = edgeY(x, width, height, time, 'top')
  const bottom = edgeY(x, width, height, time, 'bottom')
  const weave =
    Math.sin(x * 0.008 + time * 0.11 + ratio * 4.2) * height * 0.006 +
    Math.sin(x * 0.014 - time * 0.07 + ratio * 2.8) * height * 0.003

  return top + (bottom - top) * ratio + weave
}

function buildRibbonPath(ctx, width, height, time, step) {
  ctx.beginPath()

  for (let x = 0; x <= width; x += step) {
    const y = edgeY(x, width, height, time, 'top')
    if (x === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }

  for (let x = width; x >= 0; x -= step) {
    ctx.lineTo(x, edgeY(x, width, height, time, 'bottom'))
  }

  ctx.closePath()
}

function drawBackground(ctx, width, height) {
  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, width, height)
}

function drawThickWave(ctx, width, height, time) {
  const step = Math.max(2, Math.floor(width / 520))

  buildRibbonPath(ctx, width, height, time, step)

  const gradient = ctx.createLinearGradient(0, height * 0.38, 0, height * 0.62)
  gradient.addColorStop(0, 'rgba(174, 198, 207, 0.02)')
  gradient.addColorStop(0.25, 'rgba(174, 198, 207, 0.1)')
  gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.28)')
  gradient.addColorStop(0.75, 'rgba(174, 198, 207, 0.1)')
  gradient.addColorStop(1, 'rgba(174, 198, 207, 0.02)')

  ctx.shadowBlur = 28
  ctx.shadowColor = 'rgba(174, 198, 207, 0.5)'
  ctx.fillStyle = gradient
  ctx.fill()
  ctx.shadowBlur = 0

  ctx.globalCompositeOperation = 'lighter'

  for (let i = 1; i < INTERNAL_STRANDS; i += 1) {
    const ratio = i / INTERNAL_STRANDS
    const centerDist = 1 - Math.abs(ratio - 0.5) * 2
    const opacity = 0.04 + centerDist * 0.08

    ctx.beginPath()
    for (let x = 0; x <= width; x += step) {
      const y = strandY(x, width, height, time, ratio)
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }

    ctx.strokeStyle = `rgba(174, 198, 207, ${opacity})`
    ctx.lineWidth = 1.2 + centerDist * 1.8
    ctx.shadowBlur = 12
    ctx.shadowColor = 'rgba(255, 255, 255, 0.35)'
    ctx.stroke()
    ctx.shadowBlur = 0
  }

  ctx.globalCompositeOperation = 'source-over'

  ctx.beginPath()
  for (let x = 0; x <= width; x += step) {
    const y = edgeY(x, width, height, time, 'top')
    if (x === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
  ctx.lineWidth = 1.5
  ctx.shadowBlur = 10
  ctx.shadowColor = 'rgba(174, 198, 207, 0.65)'
  ctx.stroke()
  ctx.shadowBlur = 0

  ctx.beginPath()
  for (let x = 0; x <= width; x += step) {
    const y = strandY(x, width, height, time, 0.5)
    if (x === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }

  ctx.strokeStyle = 'rgba(174, 198, 207, 0.22)'
  ctx.lineWidth = 2.5
  ctx.shadowBlur = 16
  ctx.shadowColor = 'rgba(255, 255, 255, 0.45)'
  ctx.stroke()
  ctx.shadowBlur = 0
}

export default function PS3Background() {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let time = 0
    let lastTimestamp = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const animate = (timestamp) => {
      if (!lastTimestamp) lastTimestamp = timestamp
      const delta = Math.min((timestamp - lastTimestamp) / 1000, 0.05)
      lastTimestamp = timestamp
      time += delta

      drawBackground(ctx, width, height)
      drawThickWave(ctx, width, height, time)

      animationRef.current = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    animationRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resize)
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full bg-black"
      aria-hidden="true"
    />
  )
}
