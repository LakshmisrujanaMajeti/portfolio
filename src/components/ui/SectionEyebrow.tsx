interface SectionEyebrowProps {
  index: string;
  label: string;
}

export function SectionEyebrow({ index, label }: SectionEyebrowProps) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span
        aria-hidden="true"
        className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#5b8cff]/80"
      />
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.32em] text-[#5b8cff]">
        {label}
      </span>
      <span className="font-mono text-[11px] text-slate-400 dark:text-[#6d748a]">
        {index}
      </span>
    </div>
  );
}
