interface BackButtonProps {
  label: string;
  onClick: () => void;
}

export function BackButton({ label, onClick }: BackButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-xl border border-theme bg-card px-3 py-2 text-sm font-semibold text-muted shadow-sm transition-all hover:-translate-x-0.5 hover:border-brand-400 hover:text-primary hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-primary transition-colors group-hover:bg-brand-light dark:group-hover:bg-brand-900/30">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="m15 18-6-6 6-6" />
          <path d="M20 12H9" />
        </svg>
      </span>
      <span>{label}</span>
    </button>
  );
}
