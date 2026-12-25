export function temperature(celsius, unit) {
  return unit === '°F' ? Math.round(celsius * 9 / 5 + 32) : celsius;
}
