const STEPS = [
  { n: "01", title: "Create an account", body: "Email and password, no card required to start." },
  { n: "02", title: "Buy or link a purchase", body: "Pay directly, or paste a key from Superhive/Gumroad." },
  { n: "03", title: "Paste the key into Blender", body: "Your dashboard shows it the moment payment clears." },
];

export function HowItWorks() {
  return (
    <div className="grid gap-8 sm:grid-cols-3">
      {STEPS.map((step) => (
        <div key={step.n}>
          <span
            className="text-xs text-[var(--ink-dim)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {step.n}
          </span>
          <p
            className="mt-2 text-[15px] text-[var(--ink)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {step.title}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-dim)]">{step.body}</p>
        </div>
      ))}
    </div>
  );
}
