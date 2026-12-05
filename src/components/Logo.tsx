export function Logo({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#A3E635" />
        <path d="M7 7 12 17 17 7" stroke="#1A2E05" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`text-[17px] font-bold tracking-[-0.03em] ${onDark ? "text-white" : "text-ink"}`}>Venora</span>
    </span>
  );
}
