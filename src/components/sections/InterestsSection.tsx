import { BrainCircuit, Compass, Microscope, Network, Terminal } from 'lucide-react';
import { personalInterests, scientificDomains } from '../../data/interests';
import type { InterestItem } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

const interestIcons: Record<InterestItem['iconName'], typeof BrainCircuit> = {
    brain: BrainCircuit,
    network: Network,
    terminal: Terminal,
    compass: Compass,
};

export function InterestsSection() {
    return (
        <section
            id="interets"
            tabIndex={-1}
            className="border-b border-slate-200/80 bg-slate-50 py-20 sm:py-28 dark:border-slate-800/80 dark:bg-midnight-900/45"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    index="05"
                    eyebrow="Centres d’intérêt & Recherche"
                    title="Domaines d’exploration scientifique et technique"
                    description="Les thématiques qui orientent ma formation en Data Science et mes choix d’architecture logicielle."
                />

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                    {/* Personal & Technical Interests */}
                    <div className="space-y-4 lg:col-span-5">
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                            Centres d’intérêt
                        </h3>
                        <div className="space-y-4">
                            {personalInterests.map((interest, idx) => {
                                const Icon = interestIcons[interest.iconName];
                                return (
                                    <Reveal key={interest.id} delay={idx * 0.05}>
                                        <article className="flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-midnight-900/85 dark:hover:border-sky-400/40">
                                            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                                                <Icon size={20} aria-hidden="true" />
                                            </div>
                                            <div>
                                                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                                    {interest.title}
                                                </h4>
                                                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                                    {interest.description}
                                                </p>
                                            </div>
                                        </article>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </div>

                    {/* Scientific Domains */}
                    <div className="space-y-4 lg:col-span-7">
                        <div className="flex items-center gap-2.5">
                            <Microscope
                                size={20}
                                aria-hidden="true"
                                className="text-blue-700 dark:text-sky-400"
                            />
                            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                Domaines d’intérêt scientifique
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {scientificDomains.map((domain, idx) => (
                                <Reveal key={domain.id} delay={idx * 0.04}>
                                    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-500/40 dark:border-slate-800 dark:bg-midnight-900/85 dark:hover:border-sky-400/40">
                                        <div>
                                            <span className="font-mono text-[11px] font-semibold text-blue-700 dark:text-sky-400">
                                                0{idx + 1} · Domaine scientifique
                                            </span>
                                            <h4 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                                                {domain.title}
                                            </h4>
                                        </div>
                                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                            {domain.focus}
                                        </p>
                                    </article>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

