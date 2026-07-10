export const screenVariants = {
  initial: { opacity: 0, scale: 0.98 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    scale: 1.02,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
}

export const slideFromRight = {
  initial: { opacity: 0, x: 80 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    x: -60,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
}

export const slideFromLeft = {
  initial: { opacity: 0, x: -80 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    x: 80,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
}

export const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

export const homeEntrance = {
  initial: { opacity: 0, y: 20 },
  animate: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

/* ── Marvel Rivals Battle Pass — OPEN transition ── */

export const RIVALS_EASE = [0.16, 1, 0.3, 1]
export const RIVALS_SNAP = [0.34, 1.45, 0.64, 1]
export const RIVALS_OPEN_DURATION = 1.15

export const selectionOpenExit = {
  initial: { x: 0, opacity: 1, scale: 1 },
  opening: {
    x: '-55%',
    opacity: 0,
    scale: 0.92,
    filter: 'blur(6px)',
    transition: { duration: 0.65, ease: RIVALS_EASE },
  },
  closing: {
    x: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.7, delay: 0.15, ease: RIVALS_EASE },
  },
}

export const rivalsDetailRoot = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.2, delay: 0.1 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.35 },
  },
}

export const rivalsAccentBar = {
  initial: { scaleX: 0, opacity: 0 },
  animate: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.3, delay: 0.25, ease: RIVALS_SNAP },
  },
}

export const blockSnap = (direction = 'right', delay = 0) => {
  const offsets = {
    right: { x: '105%', y: 0 },
    left: { x: '-105%', y: 0 },
    bottom: { x: 0, y: '105%' },
    top: { x: 0, y: '-105%' },
    scaleX: { x: 0, y: 0, scaleX: 0 },
  }

  const from = offsets[direction] ?? offsets.right

  return {
    initial: {
      opacity: direction === 'scaleX' ? 1 : 0,
      x: from.x,
      y: from.y,
      scaleX: from.scaleX ?? 1,
      scaleY: 1,
    },
    animate: {
      opacity: 1,
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      transition: {
        duration: 0.32,
        delay,
        ease: RIVALS_SNAP,
      },
    },
  }
}

export const wipeLayer = (delay = 0) => ({
  initial: { x: '110%', skewX: -18 },
  animate: {
    x: '-130%',
    transition: { duration: 0.7, delay, ease: [0.76, 0, 0.24, 1] },
  },
})
