/** Walks from point to point one pixel at a time (Bresenham) and returns an SVG path of square pixels. */
export function pixelLine(points: [x: number, y: number][], size: number) {
  const dots: [number, number][] = points.slice(0, 1)
  for (let i = 1; i < points.length; i++) {
    let [x, y] = points[i - 1]
    const [x1, y1] = points[i]
    const dx = Math.abs(x1 - x), dy = -Math.abs(y1 - y), sx = x < x1 ? 1 : -1, sy = y < y1 ? 1 : -1
    let err = dx + dy
    while (x !== x1 || y !== y1) {
      const twice = 2 * err
      if (twice >= dy) { err += dy; x += sx }
      if (twice <= dx) { err += dx; y += sy }
      dots.push([x, y])
    }
  }
  // Neighbours on one row become a single wide rectangle, so the path stays short.
  let d = ''
  for (let i = 0; i < dots.length; ) {
    let n = 1
    while (dots[i + n]?.[1] === dots[i][1] && dots[i + n][0] === dots[i][0] + n) n++
    d += `M${dots[i][0] * size} ${dots[i][1] * size}h${n * size}v${size}h${-n * size}z`
    i += n
  }
  return d
}

/** Round steps for an axis that starts at zero. */
export function axis(max: number, count = 4) {
  const rough = (max || 1) / count, unit = 10 ** Math.floor(Math.log10(rough))
  const step = [1, 2, 2.5, 5, 10].find((m) => m * unit >= rough)! * unit
  const top = Math.ceil((max || 1) / step - 1e-9) * step
  return { top, ticks: Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step) }
}
