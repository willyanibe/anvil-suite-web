"use client";

import { useState } from "react";

function GlyphQuad() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M3 5 L12 3 L21 6 L21 18 L12 21 L3 17 Z" />
      <path d="M3 5 L12 8 L21 6" />
      <path d="M12 8 L12 21" />
      <path d="M3 17 L12 15 L21 18" />
    </svg>
  );
}

function GlyphUv() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="3" y="3" width="8" height="8" />
      <rect x="13" y="3" width="8" height="8" />
      <rect x="3" y="13" width="8" height="8" />
      <path d="M15 15 L19 19 M19 15 L15 19" />
    </svg>
  );
}

function GlyphCad() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M4 20 L4 8 L12 4 L20 8 L20 20 Z" />
      <path d="M4 8 L12 12 L20 8" />
      <path d="M12 12 L12 20" />
      <path d="M2 20 L22 20" />
    </svg>
  );
}

function GlyphPrint() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M4 6 L12 3 L20 6" />
      <path d="M4 12 L12 9 L20 12" />
      <path d="M4 18 L12 15 L20 18" />
      <path d="M4 6 L4 18 M20 6 L20 18 M12 3 L12 15" />
    </svg>
  );
}

function GlyphBridge() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="2" y="9" width="6" height="6" />
      <rect x="16" y="9" width="6" height="6" />
      <path d="M8 12 L16 12" />
      <path d="M13 8 L16 12 L13 16" />
    </svg>
  );
}

function GlyphAgent() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="18" r="2.2" />
      <circle cx="19" cy="18" r="2.2" />
      <path d="M12 7.2 L5 15.8 M12 7.2 L19 15.8 M7 18 L17 18" />
    </svg>
  );
}

const MODULES: {
  key: string;
  label: string;
  blurb: string;
  detail: string;
  glyph: () => JSX.Element;
}[] = [
  {
    key: "blendermcp",
    label: "BlenderMCP",
    blurb: "AI agent bridge into the viewport",
    detail:
      "Runs an MCP server inside Blender so an AI agent can inspect the scene, run operators, and iterate on a mesh without you relaying screenshots back and forth.",
    glyph: GlyphAgent,
  },
  {
    key: "quadify",
    label: "Quadify",
    blurb: "Retopology, quad by quad",
    detail:
      "Auto-retops dense or triangulated meshes into clean quad topology. Falls back to voxel remesh on high-genus geometry that would otherwise hang.",
    glyph: GlyphQuad,
  },
  {
    key: "uvstudio",
    label: "UVStudio",
    blurb: "Batch unwrap and repair",
    detail:
      "Batch UV unwrap across a whole selection, plus a texture path repair pass for meshes that lost their material links on import.",
    glyph: GlyphUv,
  },
  {
    key: "cadprep",
    label: "CADPrep",
    blurb: "STEP and IGES cleanup",
    detail:
      "OpenCASCADE-based import for STEP and IGES files, with a seven-stage cleanup pipeline before the mesh ever touches your modifiers.",
    glyph: GlyphCad,
  },
  {
    key: "printprep",
    label: "PrintPrep",
    blurb: "Watertight for the printer",
    detail:
      "Checks and repairs non-manifold geometry so a mesh built for render doesn't fail halfway through a print job.",
    glyph: GlyphPrint,
  },
  {
    key: "blendunreal",
    label: "BlendUnreal",
    blurb: "Straight into Unreal",
    detail:
      "FBX export with collider generation, LOD chains, and a live TCP transmit link straight into an open Unreal Engine session.",
    glyph: GlyphBridge,
  },
];

export function ModuleStrip() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className="flex flex-col border-t border-[var(--line)]">
      {MODULES.map((m, i) => {
        const isOpen = openKey === m.key;
        return (
          <div key={m.key} className="border-b border-[var(--line)]">
            <button
              type="button"
              onClick={() => setOpenKey(isOpen ? null : m.key)}
              aria-expanded={isOpen}
              className="group flex w-full items-center gap-5 px-1 py-5 text-left transition-colors hover:bg-black/[0.02]"
            >
              <span
                className="w-6 shrink-0 text-[13px] text-[var(--ink-dim)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className="shrink-0 transition-colors"
                style={{ color: isOpen ? "var(--accent)" : "var(--ink)", opacity: isOpen ? 1 : 0.7 }}
              >
                <m.glyph />
              </span>
              <span
                className="w-36 shrink-0 text-[15px] text-[var(--ink)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {m.label}
              </span>
              <span
                className="flex-1 text-[14px] text-[var(--ink-dim)]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {m.blurb}
              </span>
              <span
                className="shrink-0 text-[var(--ink-dim)] transition-transform duration-200"
                style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              className="grid transition-all duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p
                  className="max-w-lg px-1 pb-5 pl-16 text-[14px] leading-relaxed text-[var(--ink-dim)]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {m.detail}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}