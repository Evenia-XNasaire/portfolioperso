import type { ReactNode } from 'react';

interface SectionHeaderProps {
    index: string;
    eyebrow: string;
    title: string;
    description?: string;
    action?: ReactNode;
    titleId?: string;
}

export function SectionHeader({
    index,
    eyebrow,
    title,
    description,
    action,
    titleId,
}: SectionHeaderProps) {
    return (
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
                <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 shadow-sm dark:border-slate-800 dark:bg-midnight-900/90 dark:text-sky-400">
                    <span className="font-mono font-bold text-blue-600 dark:text-sky-300">
                        {index}
                    </span>
                    <span className="h-3 w-px bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
                    <span>{eyebrow}</span>
                </div>
                <h2
                    id={titleId}
                    className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15] dark:text-slate-50"
                >
                    {title}
                </h2>
                {description && (
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                        {description}
                    </p>
                )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}

