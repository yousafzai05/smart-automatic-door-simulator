/** Store the three sensor readings as a 3-row, 1-column matrix. */
export function buildSensorMatrix(readings) {
  return readings.map(value => [Number(value.toFixed(2))]);
}

/** Calculate the nearest sensor reading and the threshold decision. */
export function calculateDetection(readings, threshold) {
  const nearest = Math.min(...readings);
  const detected = readings.some(value => value <= threshold);
  return {
    nearest,
    detected,
    comparisons: readings.map(value => value <= threshold)
  };
}

export function formatMatrix(matrix) {
  return matrix.map(row => row.map(value => value.toFixed(2)));
}
