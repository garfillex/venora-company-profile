export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <rect x="1" y="1" width="20" height="20" rx="4" fill="#0F172A" />
        <path d="M6 6.5 11 15.5 16 6.5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="square" />
        <rect x="14.5" y="13" width="3" height="3" fill="#2563EB" />
      </svg>
      <span className="text-[17px] font-bold tracking-[-0.03em] text-ink">venora</span>
    </span>
  );
}
