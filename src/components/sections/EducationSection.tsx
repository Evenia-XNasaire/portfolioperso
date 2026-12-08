import { Briefcase, Calendar, ExternalLink, FileCheck, GraduationCap, MapPin } from 'lucide-react';
import { educationTimeline, experienceItems } from '../../data/education';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

interface EducationSectionProps {
    onOpenCertificate: (imageSrc: string) => void;
}

export function EducationSection({ onOpenCertificate }: EducationSectionProps) {
    return (
        <section
            id="formation"
            tabIndex={-1}
            className="border-b border-slate-200/80 bg-white py-20 sm:py-28 dark:border-slate-800/80 dark:bg-midnight-950"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    index="04"
                    eyebrow="Formation & Parcours"
                    title="Parcours académique et expérience terrain"
                    description="Une progression universitaire orientée Data Science à l'Université de Yaoundé I, couplée au pilotage technique et au développement de plateformes concrètes."
                />

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    {/* Academic Timeline */}
                    <div className="lg:col-span-6">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                                <GraduationCap size={20} aria-hidden="true" />
                            </div>
                            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                                Formation académique
                            </h3>
                        </div>

                        <ol className="relative space-y-6 border-s-2 border-slate-200 ps-6 dark:border-slate-800">
                            {educationTimeline.map((edu, idx) => {
                                const isCurrent = edu.status === 'En cours';
                                return (
                                    <li key={edu.id} className="relative">
                                        <span
                                            aria-hidden="true"
                                            className={`absolute -start-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white dark:ring-midnight-950 ${
                                                isCurrent
                                                    ? 'bg-blue-600 dark:bg-sky-400'
                                                    : 'bg-slate-400 dark:bg-slate-600'
                                            }`}
                                        />

                                        <Reveal delay={idx * 0.08}>
                                            <article className="rounded-2xl border border-slate-200/90 bg-slate-50/75 p-6 shadow-sm dark:border-slate-800 dark:bg-midnight-900/75">
                                                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                                                        <Calendar size={13} aria-hidden="true" />
                                                        {edu.period}
                                                    </span>
                                                    <span
                                                        className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                                                            isCurrent
                                                                ? 'bg-blue-600/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300'
                                                                : 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                                                        }`}
                                                    >
                                                        {edu.status}
                                                    </span>
                                                </div>

                                                <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                                    {edu.degree} – {edu.specialization}
                                                </h4>

                                                <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                                                    <span>{edu.institution}</span>
                                                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                                                        <MapPin size={12} aria-hidden="true" />
                                                        {edu.location}
                                                    </span>
                                                </p>

                                                <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                                                    {edu.highlights.map((item) => (
                                                        <li key={item} className="flex items-start gap-2.5">
                                                            <span
                                                                aria-hidden="true"
                                                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-sky-400"
                                                            />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </article>
                                        </Reveal>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>

                    {/* Practical Engineering Experience */}
                    <div className="lg:col-span-6">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                                <Briefcase size={20} aria-hidden="true" />
                            </div>
                            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                                Expériences de réalisation
                            </h3>
                        </div>

                        <div className="space-y-6">
                            {experienceItems.map((exp, idx) => (
                                <Reveal key={exp.id} delay={idx * 0.08}>
                                    <article className="rounded-2xl border border-slate-200/90 bg-slate-50/75 p-6 shadow-sm dark:border-slate-800 dark:bg-midnight-900/75">
                                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                                            <span className="font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">
                                                {exp.period}
                                            </span>
                                            {exp.organizationUrl ? (
                                                <a
                                                    href={exp.organizationUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-sky-300"
                                                >
                                                    <span>{exp.organization}</span>
                                                    <ExternalLink size={12} aria-hidden="true" />
                                                </a>
                                            ) : (
                                                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                                    {exp.organization}
                                                </span>
                                            )}
                                        </div>

                                        <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                            {exp.role}
                                        </h4>
                                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                            {exp.summary}
                                        </p>

                                        <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                                            {exp.bullets.map((bullet) => (
                                                <li key={bullet} className="flex items-start gap-2.5">
                                                    <span
                                                        aria-hidden="true"
                                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-sky-400"
                                                    />
                                                    <span>{bullet}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        {exp.hasCertificate && exp.certificateImage && (
                                            <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        onOpenCertificate(exp.certificateImage!)
                                                    }
                                                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-midnight-950 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                                                >
                                                    <FileCheck size={16} aria-hidden="true" />
                                                    <span>Consulter l’attestation ARITeD</span>
                                                </button>
                                            </div>
                                        )}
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

