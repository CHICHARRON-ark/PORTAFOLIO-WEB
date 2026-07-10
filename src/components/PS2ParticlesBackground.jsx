import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 7
const BASE_OPACITY = 0.3

function createParticles() {
  return Array.from({ length: PARTICLE_COUNT }, (_, index) => ({
    index,
    size: 2.2 + (index % 4) * 0.5,
  }))
}

function rotateX(x, y, z, angle) {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  return { x, y: y * cos - z * sin, z: y * sin + z * cos }
}

function rotateY(x, y, z, angle) {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  return { x: x * cos + z * sin, y, z: -x * sin + z * cos }
}

function rotateZ(x, y, z, angle) {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  return { x: x * cos - y * sin, y: x * sin + y * cos, z }
}

function organicMotion(time, baseRadius) {
  const ringRotation =
    time * 0.24 +
    0.55 * Math.sin(time * 0.17 + 0.6) +
    0.32 * Math.sin(time * 0.29 + 2.1) +
    0.18 * Math.sin(time * 0.11 + 4.3)

  const radius =
    baseRadius *
    (1 +
      0.05 * Math.sin(time * 0.19) +
      0.035 * Math.sin(time * 0.27 + 1.4) +
      0.022 * Math.sin(time * 0.13 + 3.2))

  const tiltX =
    0.55 +
    0.18 * Math.sin(time * 0.11) +
    0.1 * Math.sin(time * 0.23 + 1.2) +
    0.06 * Math.sin(time * 0.07 + 2.8)

  const tiltY =
    0.15 * Math.sin(time * 0.13 + 0.7) +
    0.12 * Math.sin(time * 0.21 + 2.3) +
    0.07 * Math.sin(time * 0.09 + 4.1)

  const tiltZ =
    time * 0.05 +
    0.14 * Math.sin(time * 0.16 + 1.8) +
    0.09 * Math.sin(time * 0.28 + 0.4)

  const driftX =
    Math.sin(time * 0.14 + 0.9) * baseRadius * 0.04 +
    Math.sin(time * 0.22 + 2.4) * baseRadius * 0.022

  const driftY =
    Math.cos(time * 0.12 + 1.5) * baseRadius * 0.035 +
    Math.sin(time * 0.18 + 3.1) * baseRadius * 0.018

  return { ringRotation, radius, tiltX, tiltY, tiltZ, driftX, driftY }
}

function projectParticle(particle, time, centerX, centerY, baseRadius) {
  const motion = organicMotion(time, baseRadius)

  const ringAngle = (particle.index / PARTICLE_COUNT) * Math.PI * 2 + motion.ringRotation

  let x = Math.cos(ringAngle) * motion.radius
  let z = Math.sin(ringAngle) * motion.radius
  let y = 0

  ;({ x, y, z } = rotateX(x, y, z, motion.tiltX))
  ;({ x, y, z } = rotateY(x, y, z, motion.tiltY))
  ;({ x, y, z } = rotateZ(x, y, z, motion.tiltZ))

  const depth = (z / baseRadius + 1) * 0.5
  const pulse = 0.93 + Math.sin(time * 0.7 + particle.index * 0.9) * 0.07

  return {
    x: centerX + x + motion.driftX,
    y: centerY + y + motion.driftY,
    depth,
    radius: particle.size * (0.68 + depth * 0.62) * pulse,
    opacity: BASE_OPACITY * (0.48 + depth * 0.78) * pulse,
  }
}

function drawParticle(ctx, x, y, radius, opacity) {
  const glowRadius = radius * 6.2

  const gradient = ctx.createRadialGradient(x, y, 0, x, y, glowRadius)
  gradient.addColorStop(0, `rgba(255, 255, 255, ${Math.min(opacity * 1.4, 0.55)})`)
  gradient.addColorStop(0.12, `rgba(174, 198, 207, ${opacity})`)
  gradient.addColorStop(0.38, `rgba(174, 198, 207, ${opacity * 0.45})`)
  gradient.addColorStop(0.7, `rgba(174, 198, 207, ${opacity * 0.12})`)
  gradient.addColorStop(1, 'rgba(174, 198, 207, 0)')

  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.arc(x, y, glowRadius, 0, Math.PI * 2)
  ctx.fill()
}

function drawBackground(ctx, width, height) {
  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, width, height)
}

export default function PS2ParticlesBackground() {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const particlesRef = useRef(createParticles())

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

      const centerX = width * 0.5
      const centerY = height * 0.46
      const orbitRadius = Math.min(width, height) * 0.28

      const projected = particlesRef.current
        .map((particle) => projectParticle(particle, time, centerX, centerY, orbitRadius))
        .sort((a, b) => a.depth - b.depth)

      projected.forEach((particle) => {
        drawParticle(ctx, particle.x, particle.y, particle.radius, particle.opacity)
      })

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
