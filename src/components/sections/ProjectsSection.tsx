import { useState } from 'react';
import {
    ArrowUpRight,
    CheckCircle2,
    Clock3,
    Code2,
    ExternalLink,
    Eye,
    Github,
    Layers,
    Maximize2,
    PlayCircle,
    Workflow,
} from 'lucide-react';
import { projectsData } from '../../data/projects';
import { architectureArtifacts } from '../../data/architecture';
import type { ArchitectureArtifact, ProjectItem } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { TechBadge } from '../ui/TechBadge';

interface ProjectsSectionProps {
    onSelectProject: (project: ProjectItem) => void;
    onSelectDiagram: (artifact: ArchitectureArtifact) => void;
}

const projectFilters = [
    { id: 'all', label: 'Toutes les réalisations (4)' },
    { id: 'evenia-ticket', label: 'Evenia Ticket' },
    { id: 'academia-connect', label: 'Academia Connect' },
    { id: 'marunas', label: 'MarUnas' },
    { id: 'visionlab', label: 'VisionLab' },
];

export function ProjectsSection({
    onSelectProject,
    onSelectDiagram,
}: ProjectsSectionProps) {
    const [activeFilter, setActiveFilter] = useState('all');
    const [diagramKind, setDiagramKind] = useState<'ALL' | 'UML' | 'BPMN'>('ALL');
    const [featuredPreviewIdx, setFeaturedPreviewIdx] = useState(0);

    const visibleProjects =
        activeFilter === 'all'
            ? projectsData
            : projectsData.filter((p) => p.id === activeFilter);

    const featuredProject =
        activeFilter === 'all' ? projectsData[0] : visibleProjects[0];
    const gridProjects =
        activeFilter === 'all' ? projectsData.slice(1) : [];

    const filteredDiagrams =
        diagramKind === 'ALL'
            ? architectureArtifacts
            : architectureArtifacts.filter((item) => item.kind === diagramKind);

    const activeEveniaPreview =
        featuredProject?.gallery[featuredPreviewIdx] ?? featuredProject?.gallery[0];

    return (
        <section
            id="projets"
            tabIndex={-1}
            className="border-b border-slate-200/80 bg-offwhite py-20 sm:py-28 dark:border-slate-800/80 dark:bg-midnight-950"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    index="03"
                    eyebrow="Réalisations logicielles"
                    title="Projets concrets, architectures et applications en production"
                    description="Chaque projet répond à un besoin métier ou scientifique précis : conception de l'architecture, modélisation des données, API REST, interfaces utilisateur et déploiement."
                />

                {/* Project Quick Selector */}
                <div
                    role="tablist"
                    aria-label="Filtrer les réalisations"
                    className="mb-10 flex flex-wrap gap-2"
                >
                    {projectFilters.map((filter) => {
                        const selected = activeFilter === filter.id;
                        return (
                            <button
                                key={filter.id}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => {
                                    setActiveFilter(filter.id);
                                    setFeaturedPreviewIdx(0);
                                }}
                                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                                    selected
                                        ? 'border-blue-600 bg-blue-600 text-white shadow-sm dark:border-sky-400 dark:bg-sky-500 dark:text-midnight-950'
                                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700 dark:border-slate-800 dark:bg-midnight-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300'
                                }`}
                            >
                                {filter.label}
                            </button>
                        );
                    })}
                </div>

                {/* Featured Asymmetric Case Study Card */}
                {featuredProject && (
                    <Reveal className="mb-10">
                        <article className="group overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5 transition-all hover:border-blue-500/40 dark:border-slate-800 dark:bg-midnight-900/90 dark:shadow-black/40 dark:hover:border-sky-400/40">
                            <div className="grid grid-cols-1 lg:grid-cols-12">
                                {/* Interactive Screenshot Preview Column */}
                                <div className="flex flex-col justify-between bg-slate-100 p-5 sm:p-7 lg:col-span-7 dark:bg-midnight-950/80">
                                    <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md dark:border-slate-800 dark:bg-midnight-900">
                                        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-midnight-950">
                                            <div className="flex items-center gap-1.5" aria-hidden="true">
                                                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                                                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                                                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                                            </div>
                                            <span className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                                {featuredProject.liveUrl.replace(/^https?:\/\//, '')}
                                            </span>
                                            <span className="rounded-md bg-blue-600/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700 dark:bg-sky-500/15 dark:text-sky-300">
                                                Capture réelle
                                            </span>
                                        </div>

                                        <div className="aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-midnight-800">
                                            <img
                                                src={
                                                    activeEveniaPreview?.src ??
                                                    featuredProject.featuredImage
                                                }
                                                alt={
                                                    activeEveniaPreview?.alt ??
                                                    featuredProject.featuredAlt
                                                }
                                                width={960}
                                                height={600}
                                                loading="lazy"
                                                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                                            />
                                        </div>
                                    </div>

                                    {/* Real Multi-View Thumbnail Switcher */}
                                    {featuredProject.gallery.length > 1 && (
                                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                            <div className="flex flex-wrap gap-2">
                                                {featuredProject.gallery.slice(0, 4).map((item, idx) => (
                                                    <button
                                                        key={item.src}
                                                        type="button"
                                                        onClick={() => setFeaturedPreviewIdx(idx)}
                                                        aria-label={`Aperçu ${idx + 1} de ${featuredProject.title}`}
                                                        className={`h-12 w-20 overflow-hidden rounded-lg border-2 transition-all ${
                                                            featuredPreviewIdx === idx
                                                                ? 'border-blue-600 ring-2 ring-blue-500/25 dark:border-sky-400 dark:ring-sky-400/25'
                                                                : 'border-slate-200 opacity-75 hover:opacity-100 dark:border-slate-800'
                                                        }`}
                                                    >
                                                        <img
                                                            src={item.src}
                                                            alt=""
                                                            loading="lazy"
                                                            className="h-full w-full object-cover object-top"
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                            {featuredProject.videoDemo && (
                                                <button
                                                    type="button"
                                                    onClick={() => onSelectProject(featuredProject)}
                                                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-sky-400/30 dark:bg-sky-500/10 dark:text-sky-300"
                                                >
                                                    <PlayCircle size={14} aria-hidden="true" />
                                                    <span>Démo vidéo disponible</span>
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Detailed Engineering Content Column */}
                                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                                    <div>
                                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                            <span className="rounded-full bg-blue-600/10 px-3 py-1 font-mono text-xs font-semibold text-blue-700 dark:bg-sky-500/15 dark:text-sky-300">
                                                {featuredProject.category}
                                            </span>
                                            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                                                {featuredProject.period}
                                            </span>
                                        </div>

                                        <h3 className="font-display text-2xl font-extrabold text-slate-950 sm:text-3xl dark:text-white">
                                            {featuredProject.title}
                                        </h3>
                                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                                            {featuredProject.shortDescription}
                                        </p>

                                        <div className="mt-5 space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-midnight-950/60">
                                            <div>
                                                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-sky-400">
                                                    Problème &amp; Contribution
                                                </p>
                                                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                                    {featuredProject.personalContribution}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Key Implemented vs Ongoing (Honest Distinction) */}
                                        <div className="mt-5 space-y-2">
                                            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                                                <CheckCircle2 size={14} aria-hidden="true" />
                                                Fonctionnalités développées
                                            </p>
                                            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                                                {featuredProject.implementedFeatures
                                                    .slice(0, 4)
                                                    .map((feat) => (
                                                        <li key={feat} className="flex items-start gap-2">
                                                            <span
                                                                aria-hidden="true"
                                                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500"
                                                            />
                                                            <span>{feat}</span>
                                                        </li>
                                                    ))}
                                            </ul>

                                            {featuredProject.inProgressFeatures &&
                                                featuredProject.inProgressFeatures.length > 0 && (
                                                    <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-50/70 px-3.5 py-2.5 dark:border-amber-400/20 dark:bg-amber-500/10">
                                                        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                                                            <Clock3 size={13} aria-hidden="true" />
                                                            En cours d’évolution
                                                        </p>
                                                        <p className="mt-1 text-xs text-amber-900/90 dark:text-amber-200/90">
                                                            {featuredProject.inProgressFeatures[0]}
                                                        </p>
                                                    </div>
                                                )}
                                        </div>

                                        <div className="mt-5 flex flex-wrap gap-1.5">
                                            {featuredProject.technologies.map((tech) => (
                                                <TechBadge key={tech} label={tech} />
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                                        <button
                                            type="button"
                                            onClick={() => onSelectProject(featuredProject)}
                                            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 dark:bg-sky-500 dark:text-midnight-950 dark:hover:bg-sky-400"
                                        >
                                            <Eye size={16} aria-hidden="true" />
                                            <span>Détails techniques</span>
                                        </button>

                                        <a
                                            href={featuredProject.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-midnight-800 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
                                        >
                                            <span>Visiter le projet</span>
                                            <ExternalLink size={16} aria-hidden="true" />
                                        </a>

                                        {featuredProject.githubUrl && (
                                            <a
                                                href={featuredProject.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Code source GitHub de ${featuredProject.title}`}
                                                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-midnight-950 dark:text-slate-200"
                                            >
                                                <Github size={16} aria-hidden="true" />
                                                <span>Code</span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </article>
                    </Reveal>
                )}

                {/* Asymmetric Grid for Academia Connect, MarUnas & VisionLab */}
                {gridProjects.length > 0 && (
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
                        {gridProjects.map((project, idx) => {
                            // Asymmetric grid spans on desktop: 7 cols + 5 cols + 12 cols split or 6+6+12
                            const colSpanClass =
                                idx === 0
                                    ? 'lg:col-span-6'
                                    : idx === 1
                                      ? 'lg:col-span-6'
                                      : 'lg:col-span-12';
                            const isWideBottom = idx === 2;

                            return (
                                <Reveal key={project.id} delay={idx * 0.06} className={colSpanClass}>
                                    <article
                                        className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-midnight-900/85 dark:hover:border-sky-400/40 ${
                                            isWideBottom ? 'lg:grid lg:grid-cols-12' : ''
                                        }`}
                                    >
                                        {/* Preview Header */}
                                        <div
                                            className={`relative overflow-hidden bg-slate-100 dark:bg-midnight-950 ${
                                                isWideBottom
                                                    ? 'lg:col-span-6 lg:min-h-[22rem]'
                                                    : 'aspect-[16/10]'
                                            }`}
                                        >
                                            <img
                                                src={project.featuredImage}
                                                alt={project.featuredAlt}
                                                width={800}
                                                height={500}
                                                loading="lazy"
                                                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                                            />
                                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950/65 via-transparent to-transparent" />

                                            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                                                <span className="rounded-full border border-white/20 bg-midnight-950/80 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md">
                                                    {project.category}
                                                </span>
                                            </div>

                                            {project.videoDemo && (
                                                <button
                                                    type="button"
                                                    onClick={() => onSelectProject(project)}
                                                    className="absolute right-4 bottom-4 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/25 bg-midnight-950/85 px-3.5 py-1.5 text-xs font-semibold text-sky-300 backdrop-blur-md transition-colors hover:bg-blue-600 hover:text-white"
                                                >
                                                    <PlayCircle size={15} aria-hidden="true" />
                                                    <span>Voir la démo vidéo</span>
                                                </button>
                                            )}
                                        </div>

                                        {/* Card Body */}
                                        <div
                                            className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                                                isWideBottom ? 'lg:col-span-6' : ''
                                            }`}
                                        >
                                            <div>
                                                <div className="mb-2 flex items-center justify-between gap-2">
                                                    <span className="text-xs font-semibold text-blue-700 dark:text-sky-400">
                                                        {project.contextBadge}
                                                    </span>
                                                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                                                        {project.period}
                                                    </span>
                                                </div>

                                                <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
                                                    {project.title}
                                                </h3>
                                                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                                    {project.shortDescription}
                                                </p>

                                                <div className="mt-4 space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-midnight-950/60">
                                                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                                        <strong className="font-semibold text-slate-900 dark:text-white">
                                                            Enjeu :
                                                        </strong>{' '}
                                                        {project.problemSolved}
                                                    </p>
                                                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                                        <strong className="font-semibold text-slate-900 dark:text-white">
                                                            Apport :
                                                        </strong>{' '}
                                                        {project.personalContribution}
                                                    </p>
                                                </div>

                                                <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                                                    {project.implementedFeatures
                                                        .slice(0, 3)
                                                        .map((feat) => (
                                                            <li
                                                                key={feat}
                                                                className="flex items-start gap-2"
                                                            >
                                                                <CheckCircle2
                                                                    size={14}
                                                                    aria-hidden="true"
                                                                    className="mt-0.5 shrink-0 text-blue-600 dark:text-sky-400"
                                                                />
                                                                <span>{feat}</span>
                                                            </li>
                                                        ))}
                                                </ul>

                                                <div className="mt-5 flex flex-wrap gap-1.5">
                                                    {project.technologies.map((tech) => (
                                                        <TechBadge key={tech} label={tech} />
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                                                <button
                                                    type="button"
                                                    onClick={() => onSelectProject(project)}
                                                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-sky-500 dark:text-midnight-950 dark:hover:bg-sky-400"
                                                >
                                                    <Layers size={16} aria-hidden="true" />
                                                    <span>Détails techniques</span>
                                                </button>

                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-midnight-800 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
                                                >
                                                    <span>Visiter le projet</span>
                                                    <ArrowUpRight size={16} aria-hidden="true" />
                                                </a>
                                            </div>
                                        </div>
                                    </article>
                                </Reveal>
                            );
                        })}
                    </div>
                )}

                {/* Software Architecture & Modeling Gallery (UML & BPMN) */}
                <Reveal className="mt-20">
                    <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm sm:p-9 dark:border-slate-800 dark:bg-midnight-900/75">
                        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                            <div className="max-w-2xl">
                                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-sky-400/20 dark:bg-sky-500/10 dark:text-sky-300">
                                    <Workflow size={14} aria-hidden="true" />
                                    <span>Ingénierie &amp; Conception logicielle</span>
                                </div>
                                <h3 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                                    Modélisation d’architecture (UML &amp; BPMN 2.0)
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                    Au-delà du code, je formalise les systèmes complexes avant et pendant l’implémentation : architecture en composants, patrons GoF, automates à états finis et workflows métiers BPMN (exemple issu de la conception du système CIVICA).
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer les diagrammes">
                                {(['ALL', 'UML', 'BPMN'] as const).map((kind) => (
                                    <button
                                        key={kind}
                                        type="button"
                                        onClick={() => setDiagramKind(kind)}
                                        className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                                            diagramKind === kind
                                                ? 'border-blue-600 bg-blue-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-midnight-950'
                                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-midnight-950 dark:text-slate-300'
                                        }`}
                                    >
                                        {kind === 'ALL' ? 'Tous' : kind}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredDiagrams.map((artifact) => (
                                <article
                                    key={artifact.id}
                                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/70 transition-all hover:border-blue-500/40 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-midnight-950/70 dark:hover:border-sky-400/40 dark:hover:bg-midnight-950"
                                >
                                    <button
                                        type="button"
                                        onClick={() => onSelectDiagram(artifact)}
                                        aria-label={`Agrandir ${artifact.title}`}
                                        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-white text-left dark:border-slate-800"
                                    >
                                        <img
                                            src={artifact.src}
                                            alt={artifact.alt}
                                            width={640}
                                            height={400}
                                            loading="lazy"
                                            className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                                        />
                                        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-md bg-midnight-900/85 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                                            <Code2 size={11} aria-hidden="true" />
                                            {artifact.kind}
                                        </span>
                                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-midnight-900/85 px-2.5 py-1 text-[11px] font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100">
                                            <Maximize2 size={12} aria-hidden="true" />
                                            Agrandir
                                        </span>
                                    </button>

                                    <div className="p-4">
                                        <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                                            {artifact.title}
                                        </h4>
                                        <p className="mt-1 text-xs font-medium text-blue-700 dark:text-sky-400">
                                            {artifact.subtitle}
                                        </p>
                                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                            {artifact.description}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
