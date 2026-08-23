export function AnvilMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 22 L28 22 L28 25 L4 25 Z" />
      <path d="M9 22 L9 17 L23 17 L23 22" />
      <path d="M9 17 L6 12 L11 10 L14 14 L14 17" />
      <path d="M14 14 L20 8 L23 11 L17 17" />
    </svg>
  );
}
