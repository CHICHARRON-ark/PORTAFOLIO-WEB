import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 110
const COLORS = ['#E8F4F8', '#AEC6CF', '#C8DDE6']

function randomColor() {
  const roll = Math.random()
  if (roll > 0.55) return COLORS[0]
  if (roll > 0.25) return COLORS[1]
  return COLORS[2]
}

function createParticle(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    z: Math.random(),
    vx: (Math.random() - 0.5) * 0.38,
    vy: (Math.random() - 0.5) * 0.32,
    size: 0.2 + Math.random() * 0.9,
    color: randomColor(),
    phase: Math.random() * Math.PI * 2,
    drift: 0.55 + Math.random() * 0.85,
  }
}

function hexToRgb(hex) {
  const value = hex.replace('#', '')
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  }
}

function drawBackground(ctx, width, height, time) {
  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, width, height)

  const centerX = width * 0.5
  const centerY = height * 0.48
  const pulse = 0.88 + Math.sin(time * 0.35) * 0.12
  const mistRadius = Math.min(width, height) * 0.52 * pulse

  const mist = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, mistRadius)
  mist.addColorStop(0, `rgba(240, 248, 255, ${0.12 * pulse})`)
  mist.addColorStop(0.25, `rgba(174, 198, 207, ${0.08 * pulse})`)
  mist.addColorStop(0.55, `rgba(174, 198, 207, ${0.035 * pulse})`)
  mist.addColorStop(1, 'rgba(0, 0, 0, 0)')

  ctx.fillStyle = mist
  ctx.fillRect(0, 0, width, height)
}

function drawParticle(ctx, particle, time) {
  const { r, g, b } = hexToRgb(particle.color)
  const depth = particle.z
  const twinkle = 0.75 + Math.sin(time * 0.8 + particle.phase) * 0.25
  const bokehRadius = particle.size * (1.2 + depth * 28)
  const opacity = (0.03 + depth * 0.28) * twinkle

  const gradient = ctx.createRadialGradient(
    particle.x,
    particle.y,
    0,
    particle.x,
    particle.y,
    bokehRadius,
  )
  gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${Math.min(opacity * 1.2, 0.55)})`)
  gradient.addColorStop(0.2, `rgba(${r}, ${g}, ${b}, ${opacity * 0.65})`)
  gradient.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${opacity * 0.18})`)
  gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)

  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.arc(particle.x, particle.y, bokehRadius, 0, Math.PI * 2)
  ctx.fill()

  if (depth > 0.72) {
    const core = ctx.createRadialGradient(
      particle.x,
      particle.y,
      0,
      particle.x,
      particle.y,
      bokehRadius * 0.18,
    )
    core.addColorStop(0, `rgba(255, 255, 255, ${opacity * 0.45})`)
    core.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)
    ctx.fillStyle = core
    ctx.beginPath()
    ctx.arc(particle.x, particle.y, bokehRadius * 0.18, 0, Math.PI * 2)
    ctx.fill()
  }
}

function updateParticle(particle, width, height, delta, time) {
  const speed = particle.drift * (0.55 + particle.z * 1.1)

  particle.x += particle.vx * speed * delta * 60
  particle.y += particle.vy * speed * delta * 60
  particle.z += Math.sin(time * 0.25 + particle.phase) * 0.0004

  const margin = 80
  if (particle.x < -margin) particle.x = width + margin
  if (particle.x > width + margin) particle.x = -margin
  if (particle.y < -margin) particle.y = height + margin
  if (particle.y > height + margin) particle.y = -margin

  if (particle.z < 0.05 || particle.z > 0.98) {
    particle.z = 0.1 + Math.random() * 0.85
    particle.x = Math.random() * width
    particle.y = Math.random() * height
  }
}

export default function PS5Background() {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const particlesRef = useRef([])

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

      if (particlesRef.current.length === 0) {
        particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () =>
          createParticle(width, height),
        )
      }
    }

    const animate = (timestamp) => {
      if (!lastTimestamp) lastTimestamp = timestamp
      const delta = Math.min((timestamp - lastTimestamp) / 1000, 0.05)
      lastTimestamp = timestamp
      time += delta

      drawBackground(ctx, width, height, time)

      particlesRef.current.forEach((particle) => {
        updateParticle(particle, width, height, delta, time)
      })

      const sorted = [...particlesRef.current].sort((a, b) => a.z - b.z)
      sorted.forEach((particle) => drawParticle(ctx, particle, time))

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
