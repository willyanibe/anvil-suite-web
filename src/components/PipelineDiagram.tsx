"use client";

import { useState } from "react";

const STAGES = [
  { key: "mesh", label: "mesh", detail: "Dense scan, sculpt export, or a triangulated import." },
  { key: "retopo", label: "retopo", detail: "Quadify rebuilds it in clean, animation-ready quads." },
  { key: "unwrap", label: "unwrap", detail: "UVStudio batch-unwraps and repairs texture paths." },
  { key: "export", label: "export", detail: "BlendUnreal or PrintPrep hands it off, LODs and all." },
];

export function PipelineDiagram() {
  const [active, setActive] = useState<number | null>(null);
  const w = 640;
  const h = 90;
  const nodeGap = w / (STAGES.length - 1);
  const shown = active ?? 0;

  return (
    <div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-auto w-full max-w-xl cursor-pointer"
        role="img"
        aria-label="Pipeline: mesh, retopo, unwrap, export"
      >
        <line x1={0} y1={h / 2} x2={w} y2={h / 2} stroke="#e4e3dd" strokeWidth={1} />
        <line
          x1={0}
          y1={h / 2}
          x2={active === null ? 0 : shown * nodeGap}
          y2={h / 2}
          stroke="var(--accent)"
          strokeWidth={1.5}
          style={{ transition: "x2 300ms ease-out" }}
        />
        {STAGES.map((stage, i) => {
          const x = i * nodeGap;
          const isActive = active === i;
          return (
            <g
              key={stage.key}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={0}
              role="button"
              aria-label={stage.label}
            >
              <circle cx={x} cy={h / 2} r={12} fill="transparent" />
              <circle
                cx={x}
                cy={h / 2}
                r={isActive ? 5.5 : 4}
                fill={isActive ? "var(--accent)" : "#fafaf8"}
                stroke={isActive ? "var(--accent)" : "#14140f"}
                strokeWidth={1.2}
                style={{ transition: "all 150ms ease-out" }}
              />
              <text
                x={x}
                y={h / 2 - 16}
                textAnchor={i === 0 ? "start" : i === STAGES.length - 1 ? "end" : "middle"}
                fontSize={12}
                fill={isActive ? "var(--ink)" : "#6b6b63"}
                fontFamily="var(--font-mono)"
                style={{ transition: "fill 150ms ease-out" }}
              >
                {stage.label}
              </text>
            </g>
          );
        })}
      </svg>
      <p
        className="mt-4 min-h-[1.5em] text-[13px] text-[var(--ink-dim)]"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {STAGES[shown].detail}
      </p>
    </div>
  );
}