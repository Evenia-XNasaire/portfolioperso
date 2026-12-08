import { useEffect, useRef, useState } from 'react';
import {
    CheckCircle2,
    Clock3,
    ExternalLink,
    Github,
    Image as ImageIcon,
    Layers,
    PlayCircle,
    X,
} from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { TechBadge } from '../ui/TechBadge';
import { ProjectCarousel } from '../ui/ProjectCarousel';

interface ProjectDetailModalProps {
    project: ProjectItem | null;
    onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [showVideo, setShowVideo] = useState(false);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (project) {
            setShowVideo(false);
            if (!dialog.open) {
                dialog.showModal();
            }
        } else if (dialog.open) {
            dialog.close();
        }
    }, [project]);

    const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
        if (event.target === dialogRef.current) {
            onClose();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={project ? `project-modal-title-${project.id}` : undefined}
            onClick={handleBackdropClick}
            onClose={onClose}
            className="w-[min(95dvw,78rem)] overflow-hidden bg-white text-slate-900 dark:bg-midnight-900 dark:text-slate-100"
        >
            {project && (
                <div className="flex h-[min(90dvh,56rem)] flex-col">
                    {/* Header */}
                    <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 bg-slate-50/95 px-5 py-4 backdrop-blur sm:px-7 dark:border-slate-800 dark:bg-midnight-950/95">
                        <div className="min-w-0">
                            <div className="mb-1.5 flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-blue-600/10 px-3 py-0.5 font-mono text-xs font-semibold text-blue-700 dark:bg-sky-500/15 dark:text-sky-300">
                                    {project.category}
                                </span>
                                <span className="rounded-full border border-slate-200 bg-white px-3 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-midnight-900 dark:text-slate-200">
                                    {project.roleBadge}
                                </span>
                                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                                    {project.period}
                                </span>
                            </div>
                            <h1
                                id={`project-modal-title-${project.id}`}
                                className="font-display text-2xl font-extrabold text-slate-950 sm:text-3xl dark:text-white"
                            >
                                {project.title}
                            </h1>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                {project.teamSummary}
                            </p>
                        </div>

                        <button
                            type="button"
                            autoFocus
                            onClick={onClose}
                            aria-label={`Fermer les détails de ${project.title}`}
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-midnight-800 dark:text-slate-200 dark:hover:bg-midnight-700"
                        >
                            <X size={20} aria-hidden="true" />
                        </button>
                    </div>

                    {/* Scrollable Body */}
                    <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8">
                        {/* Top 12-Column Case Study Split: Media Left + Context & Tech Right */}
                        <div className="mb-8 grid grid-cols-1 gap-7 lg:grid-cols-12">
                            <div className="space-y-3 lg:col-span-7">
                                {project.videoDemo && (
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setShowVideo(false)}
                                            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                                                !showVideo
                                                    ? 'border-blue-600 bg-blue-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-midnight-950'
                                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-midnight-800 dark:text-slate-200'
                                            }`}
                                        >
                                            <ImageIcon size={15} aria-hidden="true" />
                                            <span>Galerie ({project.gallery.length})</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setShowVideo(true)}
                                            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                                                showVideo
                                                    ? 'border-blue-600 bg-blue-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-midnight-950'
                                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-midnight-800 dark:text-slate-200'
                                            }`}
                                        >
                                            <PlayCircle size={15} aria-hidden="true" />
                                            <span>Démonstration vidéo</span>
                                        </button>
                                    </div>
                                )}

                                {showVideo && project.videoDemo ? (
                                    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-midnight-950 dark:border-slate-800">
                                        <video
                                            controls
                                            preload="none"
                                            poster={project.videoDemo.poster}
                                            width={1280}
                                            height={720}
                                            className="aspect-[16/10] w-full bg-black object-contain"
                                        >
                                            <source
                                                src={project.videoDemo.src}
                                                type={project.videoDemo.mimeType}
                                            />
                                            Votre navigateur ne prend pas en charge la lecture vidéo HTML5.
                                        </video>
                                        <figcaption className="border-t border-slate-800 bg-midnight-900 px-4 py-3 text-xs text-slate-300">
                                            <strong className="font-semibold text-white">
                                                {project.videoDemo.title} :
                                            </strong>{' '}
                                            {project.videoDemo.caption}
                                        </figcaption>
                                    </figure>
                                ) : (
                                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-midnight-950">
                                        <ProjectCarousel
                                            slides={project.gallery}
                                            projectTitle={project.title}
                                            aspectClassName="aspect-[16/10]"
                                            imageFit="contain"
                                            intervalMs={4500}
                                            showThumbnails
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col gap-4 lg:col-span-5">
                                <section className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-midnight-950/70">
                                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-sky-400">
                                        Problème adressé
                                    </h2>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                                        {project.problemSolved}
                                    </p>
                                </section>

                                <section className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-midnight-950/70">
                                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-sky-400">
                                        Rôle &amp; Contribution
                                    </h2>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                                        {project.personalContribution}
                                    </p>
                                </section>

                                <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-midnight-950/40">
                                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Stack technologique
                                    </h2>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <TechBadge key={tech} label={tech} variant="accent" />
                                        ))}
                                    </div>
                                </section>
                            </div>
                        </div>

                        {/* Architecture */}
                        <section className="mb-7 rounded-2xl border border-blue-500/20 bg-blue-50/50 p-6 dark:border-sky-400/20 dark:bg-sky-500/5">
                            <div className="flex items-center gap-2.5">
                                <Layers
                                    size={18}
                                    aria-hidden="true"
                                    className="text-blue-700 dark:text-sky-400"
                                />
                                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                    Architecture logicielle &amp; API
                                </h2>
                            </div>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                                {project.architectureSummary}
                            </p>
                            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                {project.architecturePoints.map((point) => (
                                    <li
                                        key={point}
                                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-sky-400"
                                        />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Features Implemented vs In Progress */}
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            <section className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <div className="mb-3 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                                    <CheckCircle2 size={18} aria-hidden="true" />
                                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                        Fonctionnalités développées
                                    </h2>
                                </div>
                                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                                    {project.implementedFeatures.map((feat) => (
                                        <li key={feat} className="flex items-start gap-2.5">
                                            <CheckCircle2
                                                size={16}
                                                aria-hidden="true"
                                                className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                                            />
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            {project.inProgressFeatures && project.inProgressFeatures.length > 0 && (
                                <section className="rounded-2xl border border-amber-500/25 bg-amber-50/40 p-5 dark:border-amber-400/20 dark:bg-amber-500/5">
                                    <div className="mb-3 flex items-center gap-2 text-amber-700 dark:text-amber-400">
                                        <Clock3 size={18} aria-hidden="true" />
                                        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                            Modules en cours d’amélioration
                                        </h2>
                                    </div>
                                    <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                                        {project.inProgressFeatures.map((feat) => (
                                            <li key={feat} className="flex items-start gap-2.5">
                                                <Clock3
                                                    size={16}
                                                    aria-hidden="true"
                                                    className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
                                                />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-8 dark:border-slate-800 dark:bg-midnight-950">
                        <div className="flex flex-wrap gap-3">
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-sky-500 dark:text-midnight-950 dark:hover:bg-sky-400"
                            >
                                <span>Visiter le projet</span>
                                <ExternalLink size={16} aria-hidden="true" />
                            </a>

                            {project.githubUrl && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 dark:border-slate-700 dark:bg-midnight-800 dark:text-slate-100"
                                >
                                    <Github size={16} aria-hidden="true" />
                                    <span>GitHub</span>
                                </a>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-midnight-800 dark:text-slate-200 dark:hover:bg-midnight-700"
                        >
                            Fermer
                        </button>
                    </div>
                </div>
            )}
        </dialog>
    );
}
