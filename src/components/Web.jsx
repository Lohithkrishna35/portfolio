// Original geometric spider-web drawing (SVG), used as subtle decoration.
export default function Web({ className = '', strokeWidth = 1 }) {
  const spokes = 12
  const rings = 6
  const cx = 100, cy = 100, R = 96
  const pts = (r, wobble) =>
    Array.from({ length: spokes }, (_, i) => {
      const a = (i / spokes) * Math.PI * 2
      const rr = r * (1 - wobble * ((i % 2) ? 0.06 : 0))
      return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]
    })
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
      {pts(R, 0).map(([x, y], i) => (
        <line key={'s' + i} x1={cx} y1={cy} x2={x} y2={y} />
      ))}
      {Array.from({ length: rings }, (_, k) => {
        const r = (R / rings) * (k + 1)
        const p = pts(r, 1)
        // curved threads sagging toward the centre between spokes
        const d = p
          .map(([x, y], i) => {
            const [nx, ny] = p[(i + 1) % p.length]
            const mx = (x + nx) / 2, my = (y + ny) / 2
            const qx = cx + (mx - cx) * 0.88, qy = cy + (my - cy) * 0.88
            return `${i === 0 ? `M${x},${y}` : ''} Q${qx},${qy} ${nx},${ny}`
          })
          .join(' ')
        return <path key={'r' + k} d={d} />
      })}
    </svg>
  )
}
