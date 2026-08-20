export function ViewportHud() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        className="absolute left-6 top-5 text-[11px] leading-tight text-[var(--wire)] opacity-70"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <p>OBJ anvil_suite.blend</p>
        <p>MODE object · retopo</p>
      </div>

      <div
        className="absolute bottom-5 left-6 text-[11px] leading-tight text-[var(--ink-inv-dim)] opacity-70"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <p>verts 48,204</p>
        <p>faces 24,088</p>
        <p>tris 48,176</p>
      </div>

      <div
        className="absolute bottom-5 right-6 text-[11px] text-[var(--ink-inv-dim)] opacity-60"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        x1.000 y1.000 z1.000
      </div>

      <svg
        className="absolute right-6 top-5 h-16 w-16 opacity-70"
        viewBox="0 0 64 64"
        role="presentation"
      >
        <circle cx="32" cy="32" r="2" fill="var(--ink-inv)" />
        <line x1="32" y1="32" x2="32" y2="10" stroke="#5dcaa5" strokeWidth="1.5" />
        <circle cx="32" cy="10" r="4" fill="#0f6e56" stroke="#5dcaa5" strokeWidth="1" />
        <text x="32" y="13" textAnchor="middle" fontSize="6" fill="#5dcaa5" fontFamily="var(--font-mono)">
          Z
        </text>
        <line x1="32" y1="32" x2="52" y2="42" stroke="#e24b4a" strokeWidth="1.5" />
        <circle cx="52" cy="42" r="4" fill="#791f1f" stroke="#e24b4a" strokeWidth="1" />
        <text x="52" y="45" textAnchor="middle" fontSize="6" fill="#f7c1c1" fontFamily="var(--font-mono)">
          X
        </text>
        <line x1="32" y1="32" x2="15" y2="42" stroke="#378add" strokeWidth="1.5" />
        <circle cx="15" cy="42" r="4" fill="#0c447c" stroke="#378add" strokeWidth="1" />
        <text x="15" y="45" textAnchor="middle" fontSize="6" fill="#b5d4f4" fontFamily="var(--font-mono)">
          Y
        </text>
      </svg>
    </div>
  );
}
