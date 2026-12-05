export function SectionHead({
  index,
  label,
  title,
  sub,
  className = "",
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="num text-[11px] uppercase tracking-[0.12em] text-stone">
        <span className="text-ink">{index}</span> / {label}
      </p>
      <h2 className="mt-3 text-[28px] font-bold leading-[1.1] text-ink sm:text-[40px]">{title}</h2>
      {sub && <p className="mt-4 text-[15px] leading-relaxed text-stone sm:text-base">{sub}</p>}
    </div>
  );
}
