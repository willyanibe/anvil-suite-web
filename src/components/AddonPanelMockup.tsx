const MODULE_ROWS = [
  { label: "BlenderMCP" },
  { label: "Quadify" },
  { label: "UVStudio" },
  { label: "CADPrep" },
  { label: "PrintPrep" },
  { label: "BlendUnreal" },
];

export function AddonPanelMockup() {
  return (
    <div
      className="w-full max-w-[280px] rounded border border-[var(--line)] bg-[#232320] p-4 text-[#e9e9e5] shadow-sm"
      style={{ fontFamily: "var(--font-mono)" }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-[11px] uppercase tracking-wide text-white/50">Anvil Suite</span>
        <span className="rounded-full bg-[#1f6f5c]/20 px-2 py-0.5 text-[10px] text-[#5fcbb0]">
          Ultra
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between text-[12px]">
        <span className="text-white/50">Tokens</span>
        <span className="text-[#5fcbb0]">Unlimited</span>
      </div>
      <div className="mt-1 flex items-center justify-between text-[12px]">
        <span className="text-white/50">Seat</span>
        <span className="text-white/80">Individual</span>
      </div>

      <div className="mt-4 border-t border-white/10 pt-3">
        <p className="mb-2 text-[10px] uppercase tracking-wide text-white/40">Modules</p>
        <div className="flex flex-col gap-1.5">
          {MODULE_ROWS.map((m) => (
            <div key={m.label} className="flex items-center justify-between text-[12px]">
              <span className="text-white/70">{m.label}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#5fcbb0]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
