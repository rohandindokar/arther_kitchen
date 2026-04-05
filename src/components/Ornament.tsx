export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`ornament-line ${className}`}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        className="text-gold-dark"
        aria-hidden="true"
      >
        <path
          d="M9 0L10.7 7.3L18 9L10.7 10.7L9 18L7.3 10.7L0 9L7.3 7.3L9 0Z"
          fill="currentColor"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-body text-gold-dark text-xs uppercase tracking-[0.25em] font-medium">
      {children}
    </p>
  );
}

export function SectionHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-heading text-[1.625rem] md:text-[2.125rem] font-light leading-snug tracking-wide text-maroon-dark ${className}`}
    >
      {children}
    </h2>
  );
}
