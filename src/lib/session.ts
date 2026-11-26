let startedAt = 0
let taps = 0
let active = false

/** Starts the clock and tap count for one chit. A forced start clears the last try. */
export function beginMeasuring(force = false) {
  if (active && !force) return
  startedAt = Date.now()
  taps = 0
  active = true
}

/** Counts one press toward the chit the elder is sending. */
export function addTap() {
  if (!active) beginMeasuring()
  taps += 1
}

/** Returns how many seconds and presses this chit took. */
export function readSession() {
  const post_seconds = active ? Math.max(0, Math.round((Date.now() - startedAt) / 1000)) : 0
  return { post_seconds, taps }
}

/** Stops the clock after a chit has been saved. */
export function finishSession() {
  active = false
}
