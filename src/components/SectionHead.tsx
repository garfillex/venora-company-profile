export function SectionHead({
  index,
  label,
  title,
  sub,
  dark = false,
  className = "",
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="num inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em]">
        <span className={`rounded px-1.5 py-0.5 font-semibold ${dark ? "bg-lime text-lime-ink" : "bg-accent text-white"}`}>
          {index}
        </span>
        <span className={dark ? "text-navy-muted" : "text-accent"}>{label}</span>
      </p>
      <h2 className={`mt-3 text-[28px] font-bold leading-[1.1] sm:text-[40px] ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {sub && (
        <p className={`mt-3 text-[15px] leading-relaxed sm:text-base ${dark ? "text-navy-muted" : "text-stone"}`}>{sub}</p>
      )}
    </div>
  );
}
