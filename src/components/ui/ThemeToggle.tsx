import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
    isDark: boolean;
    onToggle: () => void;
}

export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
    const label = isDark ? 'Activer le mode clair' : 'Activer le mode sombre';

    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={label}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 text-slate-700 shadow-sm transition-colors hover:border-blue-400/60 hover:bg-slate-100 hover:text-blue-700 dark:border-slate-700/80 dark:bg-midnight-800/90 dark:text-sky-300 dark:hover:border-sky-400/50 dark:hover:bg-midnight-700 dark:hover:text-sky-200"
        >
            {isDark ? (
                <Sun size={18} aria-hidden="true" />
            ) : (
                <Moon size={18} aria-hidden="true" />
            )}
        </button>
    );
}

