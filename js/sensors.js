export const DETECTION_THRESHOLD = 2.0;

/** Three virtual channels share the person's distance with small offsets. */
export function readSensors(personDistance) {
  const d = Math.max(0.4, Math.min(6, Number(personDistance)));
  return [d, Math.min(6, d + 0.25), Math.max(0.4, d - 0.2)].map(v => Number(v.toFixed(2)));
}

export function isPersonDetected(readings) {
  return readings.some(distance => distance <= DETECTION_THRESHOLD);
}
