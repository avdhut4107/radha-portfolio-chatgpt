export function winner(a, b) {
  if (Math.max(a, b) === 30 || (Math.max(a, b) >= 21 && Math.abs(a - b) >= 2)) return a > b ? 0 : 1
  return null
}
export function getGame(points) {
  const a = points.filter((p) => p === 0).length
  const b = points.length - a
  return { score: [a, b], server: points.at(-1) ?? 0, won: winner(a, b) }
}
