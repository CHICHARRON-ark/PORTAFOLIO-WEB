let audioCtx = null
let transitionBuffer = null
let clashBuffer = null
let buffersPromise = null
let blockHitCount = 0
let closeTimeouts = []

const MASTER_VOLUME = 2.8
const SAMPLE_RATE = 44100

const SWORD_RING = [
  { ratio: 1, amp: 1, decay: 0.18, q: 14 },
  { ratio: 1.33, amp: 0.72, decay: 0.14, q: 12 },
  { ratio: 1.71, amp: 0.48, decay: 0.11, q: 11 },
  { ratio: 2.19, amp: 0.3, decay: 0.09, q: 10 },
  { ratio: 2.87, amp: 0.18, decay: 0.07, q: 9 },
  { ratio: 3.64, amp: 0.1, decay: 0.05, q: 8 },
]

function getCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioCtx
}

export function resumeAudio() {
  const ctx = getCtx()
  if (ctx.state === 'suspended') {
    return ctx.resume()
  }
  return Promise.resolve()
}

function createNoiseBuffer(ctx, duration = 0.05) {
  const length = Math.floor(ctx.sampleRate * duration)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length)
  }
  return buffer
}

function addSwordImpact(ctx, destination, time, intensity = 1) {
  const noise = ctx.createBufferSource()
  noise.buffer = createNoiseBuffer(ctx, 0.022)
  const bp = ctx.createBiquadFilter()
  bp.type = 'bandpass'
  bp.frequency.setValueAtTime(5200, time)
  bp.frequency.exponentialRampToValueAtTime(1800, time + 0.012)
  bp.Q.value = 1.2
  const noiseGain = ctx.createGain()
  noiseGain.gain.setValueAtTime(0.45 * intensity, time)
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.018)
  noise.connect(bp).connect(noiseGain).connect(destination)
  noise.start(time)
  noise.stop(time + 0.025)

  const edge = ctx.createOscillator()
  const edgeFilter = ctx.createBiquadFilter()
  const edgeGain = ctx.createGain()
  edge.type = 'sawtooth'
  edge.frequency.setValueAtTime(3800, time)
  edge.frequency.exponentialRampToValueAtTime(1200, time + 0.02)
  edgeFilter.type = 'highpass'
  edgeFilter.frequency.setValueAtTime(2000, time)
  edgeGain.gain.setValueAtTime(0.12 * intensity, time)
  edgeGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.022)
  edge.connect(edgeFilter).connect(edgeGain).connect(destination)
  edge.start(time)
  edge.stop(time + 0.03)
}

function addBladeRing(ctx, destination, time, { baseFreq, intensity, detune = 0, decayScale = 1 }) {
  SWORD_RING.forEach(({ ratio, amp, decay, q }) => {
    const freq = baseFreq * ratio + detune
    const osc = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq * 1.06, time)
    osc.frequency.exponentialRampToValueAtTime(freq * 0.94, time + 0.04)

    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(freq, time)
    filter.Q.setValueAtTime(q, time)

    const d = decay * decayScale
    gain.gain.setValueAtTime(amp * 0.13 * intensity, time)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + d)

    osc.connect(filter).connect(gain).connect(destination)
    osc.start(time)
    osc.stop(time + d + 0.02)
  })
}

function addSwordsClash(ctx, destination, time, { bladeA = 480, bladeB = 530, intensity = 1 } = {}) {
  addSwordImpact(ctx, destination, time, intensity)

  addBladeRing(ctx, destination, time + 0.001, {
    baseFreq: bladeA,
    intensity,
    detune: 0,
    decayScale: 1,
  })

  addBladeRing(ctx, destination, time + 0.002, {
    baseFreq: bladeB,
    intensity: intensity * 0.88,
    detune: 6,
    decayScale: 0.9,
  })

  const shimmer = ctx.createOscillator()
  const shimmerGain = ctx.createGain()
  shimmer.type = 'sine'
  shimmer.frequency.setValueAtTime(2400, time)
  shimmer.frequency.exponentialRampToValueAtTime(900, time + 0.08)
  shimmerGain.gain.setValueAtTime(0.06 * intensity, time)
  shimmerGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.1)
  shimmer.connect(shimmerGain).connect(destination)
  shimmer.start(time)
  shimmer.stop(time + 0.12)
}

function addSwordSwipe(ctx, destination, startTime, duration = 0.38) {
  const noise = ctx.createBufferSource()
  noise.buffer = createNoiseBuffer(ctx, duration)
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(800, startTime)
  filter.frequency.exponentialRampToValueAtTime(4500, startTime + duration * 0.7)
  filter.frequency.exponentialRampToValueAtTime(1200, startTime + duration)
  filter.Q.value = 2

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.linearRampToValueAtTime(0.16, startTime + duration * 0.35)
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

  noise.connect(filter).connect(gain).connect(destination)
  noise.start(startTime)
  noise.stop(startTime + duration)

  addSwordsClash(ctx, destination, startTime + duration * 0.55, {
    bladeA: 420,
    bladeB: 475,
    intensity: 1.15,
  })
  addSwordsClash(ctx, destination, startTime + duration * 0.72, {
    bladeA: 510,
    bladeB: 560,
    intensity: 0.7,
  })
}

async function renderTransitionBuffer() {
  const duration = 0.85
  const offline = new OfflineAudioContext(1, Math.ceil(SAMPLE_RATE * duration), SAMPLE_RATE)
  addSwordSwipe(offline, offline.destination, 0, 0.42)
  return offline.startRendering()
}

async function renderClashBuffer() {
  const duration = 0.45
  const offline = new OfflineAudioContext(1, Math.ceil(SAMPLE_RATE * duration), SAMPLE_RATE)
  addSwordsClash(offline, offline.destination, 0.01, {
    bladeA: 465,
    bladeB: 515,
    intensity: 1,
  })
  return offline.startRendering()
}

async function ensureBuffers() {
  if (transitionBuffer && clashBuffer) return
  if (!buffersPromise) {
    buffersPromise = Promise.all([renderTransitionBuffer(), renderClashBuffer()]).then(
      ([transition, clash]) => {
        transitionBuffer = transition
        clashBuffer = clash
      },
    )
  }
  await buffersPromise
}

function playBuffer(buffer, reverse = false) {
  const ctx = getCtx()
  const source = ctx.createBufferSource()
  const gain = ctx.createGain()
  gain.gain.value = MASTER_VOLUME
  source.buffer = buffer
  source.connect(gain)
  gain.connect(ctx.destination)

  if (reverse) {
    source.playbackRate.value = -1
    source.start(0, buffer.duration)
  } else {
    source.start(0)
  }
}

function clearCloseTimeouts() {
  closeTimeouts.forEach(clearTimeout)
  closeTimeouts = []
}

function scheduleReverseBlockClashes() {
  clearCloseTimeouts()
  const delays = [470, 400, 330, 260, 190, 120, 50]
  delays.forEach((delay) => {
    const id = setTimeout(() => {
      playBuffer(clashBuffer, true)
    }, delay)
    closeTimeouts.push(id)
  })
}

export async function playOpenSequence() {
  await resumeAudio()
  await ensureBuffers()
  clearCloseTimeouts()
  blockHitCount = 0
  playBuffer(transitionBuffer, false)
}

export async function playCloseSequence() {
  await resumeAudio()
  await ensureBuffers()
  playBuffer(transitionBuffer, true)
  scheduleReverseBlockClashes()
}

export async function playBlockSnapSound(reverse = false) {
  await resumeAudio()
  await ensureBuffers()
  blockHitCount += 1

  if (!reverse) {
    const rates = [0.9, 1.06, 0.97, 1.1, 0.93, 1.08, 1.02]
    const rate = rates[(blockHitCount - 1) % rates.length]
    const ctx = getCtx()
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    gain.gain.value = MASTER_VOLUME
    source.buffer = clashBuffer
    source.playbackRate.value = rate
    source.connect(gain).connect(ctx.destination)
    source.start(0)
  } else {
    playBuffer(clashBuffer, true)
  }
}
