/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14140f",
        "ink-dim": "#6b6b63",
        paper: "#fafaf8",
        "paper-raised": "#ffffff",
        line: "#e4e3dd",
        accent: "#1f6f5c",
        "accent-glow": "#5fcbb0",
        warn: "#b8541a",
        danger: "#c92a2a",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};