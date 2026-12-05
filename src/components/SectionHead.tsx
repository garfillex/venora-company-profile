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
    <div className={`max-w-3xl ${className}`}>
      <p className="inline-flex items-center gap-2 text-sm font-semibold">
        <span className={`num rounded px-1.5 py-0.5 text-xs ${dark ? "bg-lime text-lime-ink" : "bg-accent text-white"}`}>
          {index}
        </span>
        <span className={dark ? "text-navy-muted" : "text-accent"}>{label}</span>
      </p>
      <h2
        className={`mt-3 text-[32px] font-extrabold leading-[1.06] sm:text-[40px] lg:text-[44px] ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-base leading-[1.6] sm:text-lg ${dark ? "text-navy-muted" : "text-stone"}`}>{sub}</p>
      )}
    </div>
  );
}
