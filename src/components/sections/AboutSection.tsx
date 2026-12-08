import { Cpu, Database, Globe, Layers, Server } from 'lucide-react';
import { profileData } from '../../data/profile';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

const pillarIcons = [Layers, Cpu, Server, Database];

export function AboutSection() {
    return (
        <section
            id="a-propos"
            tabIndex={-1}
            className="border-b border-slate-200/80 bg-white py-20 sm:py-28 dark:border-slate-800/80 dark:bg-midnight-950"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    index="01"
                    eyebrow="À propos"
                    title="Concevoir des solutions numériques de bout en bout"
                    description={profileData.aboutLead}
                />

                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Visual Profile & Languages Card */}
                    <Reveal className="lg:col-span-5">
                        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-50/80 p-5 shadow-sm dark:border-slate-800 dark:bg-midnight-900/80">
                            <div className="relative aspect-[4/3.6] overflow-hidden rounded-2xl bg-slate-200 dark:bg-midnight-800">
                                <img
                                    src={profileData.portraitAbout}
                                    alt="NASSARAMADJI Nasaire au travail dans un environnement d'ingénierie logicielle"
                                    width={480}
                                    height={432}
                                    loading="lazy"
                                    className="h-full w-full object-cover object-top"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950/70 via-transparent to-transparent" />
                                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-xl border border-white/15 bg-midnight-950/80 px-3.5 py-2.5 text-white backdrop-blur-md">
                                    <span className="flex items-center gap-2 text-xs font-semibold">
                                        <Globe size={15} aria-hidden="true" className="text-sky-400" />
                                        {profileData.location}
                                    </span>
                                    <span className="font-mono text-[11px] text-sky-300">
                                        Université de Yaoundé I
                                    </span>
                                </div>
                            </div>

                            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {profileData.languages.map((lang) => (
                                    <div
                                        key={lang.name}
                                        className="rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-midnight-950/80"
                                    >
                                        <p className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-sky-400">
                                            {lang.name}
                                        </p>
                                        <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                                            {lang.level}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Reveal>

                    {/* Narrative & Domain Pillars */}
                    <div className="space-y-8 lg:col-span-7">
                        <Reveal delay={0.05} className="space-y-4">
                            {profileData.aboutParagraphs.map((paragraph, idx) => (
                                <p
                                    key={idx}
                                    className="text-base leading-relaxed text-slate-600 sm:text-[1.0625rem] dark:text-slate-300"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </Reveal>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {profileData.aboutPillars.map((pillar, idx) => {
                                const Icon = pillarIcons[idx % pillarIcons.length];
                                return (
                                    <Reveal key={pillar.title} delay={0.08 + idx * 0.05}>
                                        <article className="h-full rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-midnight-900/60 dark:hover:border-sky-400/40 dark:hover:bg-midnight-900">
                                            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                                                <Icon size={20} aria-hidden="true" />
                                            </div>
                                            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                                {pillar.title}
                                            </h3>
                                            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                                {pillar.description}
                                            </p>
                                        </article>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
