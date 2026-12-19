interface SealProps {
  char: string;
  className?: string;
}

/** El sello rojo (hanko): la firma del sitio, en el hero y el pie. */
export function Seal({ char, className = '' }: SealProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] bg-seal font-serif text-[15px] leading-none text-accent-foreground ${className}`}
    >
      {char}
    </span>
  );
}

interface SectionHeaderProps {
  title: string;
  description?: string;
}

export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <header className="mb-12 max-w-2xl md:mb-16">
      <h2 className="font-serif text-4xl font-medium leading-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-secondary-ink">{description}</p>
      )}
    </header>
  );
}
