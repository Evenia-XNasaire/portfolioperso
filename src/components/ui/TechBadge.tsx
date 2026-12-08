interface TechBadgeProps {
    label: string;
    variant?: 'default' | 'accent' | 'subtle';
}

export function TechBadge({ label, variant = 'default' }: TechBadgeProps) {
    const styles =
        variant === 'accent'
            ? 'border-blue-500/25 bg-blue-50 text-blue-800 dark:border-sky-400/25 dark:bg-sky-500/10 dark:text-sky-300'
            : variant === 'subtle'
              ? 'border-slate-200/80 bg-slate-100/80 text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-300'
              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400/50 hover:text-blue-700 dark:border-slate-700/80 dark:bg-midnight-800/80 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-300';

    return (
        <span
            className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${styles}`}
        >
            {label}
        </span>
    );
}

