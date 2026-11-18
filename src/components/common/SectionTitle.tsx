const SectionTitle = ({
  children,
  index,
  caption,
}: Readonly<{ children: string; index?: string; caption?: string }>) => {
  return (
    <div className="w-full">
      <div className="flex items-center gap-4">
        {index ? (
          <span className="font-mono-label text-xs text-[var(--primaryColor)]">
            {index}
          </span>
        ) : null}
        <span className="h-px flex-1 bg-[var(--textColor20)]" />
      </div>

      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-4xl/[1.05] font-bold tracking-tight md:text-6xl/[1.05]">
          {children}
        </h2>
        {caption ? (
          <p className="max-w-sm text-sm/6 text-[var(--textColorLight)] md:text-right">
            {caption}
          </p>
        ) : null}
      </div>
    </div>
  );
};

export default SectionTitle;
