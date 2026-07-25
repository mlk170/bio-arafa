type BioArafaIconProps = {
  className?: string;
  label?: string;
};

export function BioArafaIcon({ className = "h-10 w-10", label = "Bio Arafa" }: BioArafaIconProps) {
  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-2xl bg-primary/10 p-2 text-3xl shadow-sm ${className}`}
      aria-label={label}
      title={label}
    >
      <span aria-hidden="true">🌿</span>
    </div>
  );
}
