import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { ArchitectureArtifact } from '../../types/portfolio';
import { TechBadge } from '../ui/TechBadge';

interface DiagramModalProps {
    artifact: ArchitectureArtifact | null;
    onClose: () => void;
}

export function DiagramModal({ artifact, onClose }: DiagramModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (artifact) {
            if (!dialog.open) dialog.showModal();
        } else if (dialog.open) {
            dialog.close();
        }
    }, [artifact]);

    const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
        if (event.target === dialogRef.current) {
            onClose();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={artifact ? `diagram-modal-title-${artifact.id}` : undefined}
            onClick={handleBackdropClick}
            onClose={onClose}
            className="w-full max-w-6xl overflow-hidden bg-white text-slate-900 dark:bg-midnight-900 dark:text-slate-100"
        >
            {artifact && (
                <div className="flex max-h-[90dvh] flex-col">
                    <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
                        <div>
                            <div className="mb-1 flex items-center gap-2">
                                <span className="rounded-md bg-blue-600/10 px-2.5 py-0.5 font-mono text-xs font-bold text-blue-700 dark:bg-sky-500/15 dark:text-sky-300">
                                    {artifact.kind}
                                </span>
                                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                    {artifact.subtitle}
                                </span>
                            </div>
                            <h1
                                id={`diagram-modal-title-${artifact.id}`}
                                className="font-display text-lg font-bold text-slate-950 sm:text-xl dark:text-white"
                            >
                                {artifact.title}
                            </h1>
                        </div>

                        <button
                            type="button"
                            autoFocus
                            onClick={onClose}
                            aria-label={`Fermer le diagramme ${artifact.title}`}
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-midnight-800"
                        >
                            <X size={20} aria-hidden="true" />
                        </button>
                    </div>

                    <div className="overflow-auto bg-slate-100 p-4 sm:p-6 dark:bg-midnight-950">
                        <div className="overflow-auto rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800">
                            <img
                                src={artifact.src}
                                alt={artifact.alt}
                                className="mx-auto max-h-[62dvh] w-auto object-contain"
                            />
                        </div>

                        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-midnight-900">
                            <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                {artifact.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5 shrink-0">
                                {artifact.tags.map((tag) => (
                                    <TechBadge key={tag} label={tag} variant="subtle" />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </dialog>
    );
}
