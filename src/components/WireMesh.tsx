export function WireMesh() {
  const cols = 9;
  const rows = 6;
  const w = 900;
  const h = 520;
  const cx = w / 2;
  const cy = h * 0.42;

  const points: { x: number; y: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = c / (cols - 1);
      const ny = r / (rows - 1);
      const bow = Math.sin(nx * Math.PI) * 30 * (1 - Math.abs(ny - 0.5) * 1.4);
      points.push({
        x: nx * w,
        y: ny * h - bow,
      });
    }
  }

  const idx = (r: number, c: number) => r * cols + c;
  const lines: string[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = points[idx(r, c)];
      const b = points[idx(r, c + 1)];
      lines.push(`M${a.x.toFixed(1)},${a.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)}`);
    }
  }
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows - 1; r++) {
      const a = points[idx(r, c)];
      const b = points[idx(r + 1, c)];
      lines.push(`M${a.x.toFixed(1)},${a.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)}`);
    }
  }

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g
        style={{
          transformOrigin: `${cx}px ${cy}px`,
          animation: "wire-rotate 34s linear infinite",
        }}
      >
        {lines.map((d, i) => (
          <path key={i} d={d} stroke="#8fe3d8" strokeOpacity={0.16} strokeWidth={1} fill="none" />
        ))}
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={1.4} fill="#8fe3d8" fillOpacity={0.35} />
        ))}
      </g>
    </svg>
  );
}