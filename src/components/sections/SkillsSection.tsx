import { useState } from 'react';
import { Code2, Database, Layers, Server, Sparkles } from 'lucide-react';
import { skillCategories } from '../../data/skills';
import type { SkillCategory } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { TechBadge } from '../ui/TechBadge';

const iconMap: Record<SkillCategory['iconName'], typeof Code2> = {
    code: Code2,
    layers: Layers,
    database: Database,
    server: Server,
    sparkles: Sparkles,
};

export function SkillsSection() {
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    const visibleCategories =
        selectedCategory === 'all'
            ? skillCategories
            : skillCategories.filter((cat) => cat.id === selectedCategory);

    return (
        <section
            id="competences"
            tabIndex={-1}
            className="border-b border-slate-200/80 bg-slate-50 py-20 sm:py-28 dark:border-slate-800/80 dark:bg-midnight-900/45"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    index="02"
                    eyebrow="Compétences techniques"
                    title="Un socle technique structuré par domaines"
                    description="Des langages de programmation au déploiement cloud, chaque compétence s'inscrit dans la conception, le développement et la mise en production d'applications concrètes."
                />

                {/* Interactive Domain Filter */}
                <div
                    role="tablist"
                    aria-label="Filtrer les compétences par domaine"
                    className="mb-10 flex flex-wrap gap-2"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={selectedCategory === 'all'}
                        onClick={() => setSelectedCategory('all')}
                        className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                            selectedCategory === 'all'
                                ? 'border-blue-600 bg-blue-600 text-white shadow-sm dark:border-sky-400 dark:bg-sky-500 dark:text-midnight-950'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700 dark:border-slate-800 dark:bg-midnight-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300'
                        }`}
                    >
                        Tous les domaines ({skillCategories.length})
                    </button>

                    {skillCategories.map((category) => {
                        const isSelected = selectedCategory === category.id;
                        return (
                            <button
                                key={category.id}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                                    isSelected
                                        ? 'border-blue-600 bg-blue-600 text-white shadow-sm dark:border-sky-400 dark:bg-sky-500 dark:text-midnight-950'
                                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700 dark:border-slate-800 dark:bg-midnight-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300'
                                }`}
                            >
                                <span className="mr-1.5 font-mono text-xs opacity-75">
                                    {category.code}.{' '}
                                </span>
                                {category.title}
                            </button>
                        );
                    })}
                </div>

                {/* Cards Grid */}
                <div
                    className={`grid grid-cols-1 gap-6 ${
                        visibleCategories.length === 1
                            ? 'max-w-3xl'
                            : 'md:grid-cols-2 lg:grid-cols-3'
                    }`}
                >
                    {visibleCategories.map((category, idx) => {
                        const Icon = iconMap[category.iconName];
                        return (
                            <Reveal key={category.id} delay={idx * 0.04}>
                                <article className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-midnight-900/85 dark:hover:border-sky-400/40 dark:hover:shadow-black/30">
                                    <div>
                                        <div className="mb-5 flex items-start justify-between gap-4">
                                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:border-sky-400/20 dark:bg-sky-500/10 dark:text-sky-400 dark:group-hover:bg-sky-500 dark:group-hover:text-midnight-950">
                                                <Icon size={22} aria-hidden="true" />
                                            </div>
                                            <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-bold text-slate-600 dark:border-slate-700 dark:bg-midnight-800 dark:text-slate-300">
                                                Catégorie {category.code}
                                            </span>
                                        </div>

                                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                                            {category.title}
                                        </h3>
                                        <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-sky-400">
                                            {category.subtitle}
                                        </p>
                                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                            {category.description}
                                        </p>
                                    </div>

                                    <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
                                        <ul
                                            aria-label={`Technologies pour ${category.title}`}
                                            className="flex flex-wrap gap-2"
                                        >
                                            {category.items.map((tech) => (
                                                <li key={tech}>
                                                    <TechBadge label={tech} />
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

