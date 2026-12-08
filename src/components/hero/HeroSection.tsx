import {
    ArrowRight,
    Download,
    Github,
    Linkedin,
    Mail,
    MapPin,
    Terminal,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { NetworkCanvas } from './NetworkCanvas';

interface HeroSectionProps {
    isDark: boolean;
}

export function HeroSection({ isDark }: HeroSectionProps) {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section
            id="accueil"
            tabIndex={-1}
            className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-offwhite via-slate-50 to-slate-100/80 pt-10 pb-20 sm:pt-16 sm:pb-28 lg:min-h-[calc(100dvh-4.5rem)] lg:py-20 dark:border-slate-800/80 dark:from-midnight-950 dark:via-midnight-900 dark:to-midnight-950"
        >
            {/* Subtle architectural grid & ambient glow */}
            <div
                aria-hidden="true"
                className="tech-grid-surface pointer-events-none absolute inset-0 opacity-70"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/15"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-10 bottom-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl dark:bg-sky-500/15"
            />

            {/* Interactive 3D Distributed System / Particle Network Canvas */}
            <NetworkCanvas isDark={isDark} />

            {/* Protective backdrop gradient behind left text column for optimal legibility */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-offwhite/90 via-offwhite/70 to-transparent lg:w-3/4 dark:from-midnight-950/92 dark:via-midnight-950/75 dark:to-transparent"
            />

            <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
                {/* Identity & Core Message */}
                <div className="lg:col-span-7">
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="mb-6 flex flex-wrap items-center gap-3"
                    >
                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-blue-800 shadow-sm backdrop-blur dark:border-sky-400/25 dark:bg-midnight-800/90 dark:text-sky-300">
                            <span
                                className="h-2 w-2 rounded-full bg-emerald-500"
                                aria-hidden="true"
                            />
                            {profileData.availabilityLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-midnight-900/80 dark:text-slate-300">
                            <MapPin size={13} aria-hidden="true" className="text-blue-600 dark:text-sky-400" />
                            {profileData.location}
                        </span>
                    </motion.div>

                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.06 }}
                    >
                        <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl lg:leading-[1.06] dark:text-white">
                            {profileData.fullName}
                        </h1>
                        <p className="mt-4 font-mono text-sm font-semibold uppercase tracking-wider text-blue-700 sm:text-base dark:text-sky-400">
                            {profileData.heroTitle}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.14 }}
                        className="mt-6 space-y-4"
                    >
                        <p className="max-w-2xl font-display text-xl font-bold leading-snug text-slate-900 sm:text-2xl dark:text-slate-100">
                            « {profileData.heroHook} »
                        </p>
                        <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                            {profileData.heroDescription}
                        </p>
                    </motion.div>

                    {/* Primary CTAs */}
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.22 }}
                        className="mt-8 flex flex-wrap items-center gap-3.5"
                    >
                        <a
                            href="#projets"
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:bg-blue-700 dark:bg-sky-500 dark:text-midnight-950 dark:shadow-sky-500/20 dark:hover:bg-sky-400"
                        >
                            <span>Découvrir mes projets</span>
                            <ArrowRight size={17} aria-hidden="true" />
                        </a>

                        <a
                            href={profileData.cv.url}
                            download={profileData.cv.fileName}
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-500/60 hover:text-blue-700 dark:border-slate-700 dark:bg-midnight-800/90 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
                        >
                            <Download size={17} aria-hidden="true" />
                            <span>{profileData.cv.label}</span>
                        </a>

                        <a
                            href="#contact"
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:border-slate-300 hover:bg-slate-200/80 dark:border-slate-700/80 dark:bg-midnight-900/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-midnight-800"
                        >
                            <Mail size={17} aria-hidden="true" />
                            <span>Me contacter</span>
                        </a>
                    </motion.div>

                    {/* Professional Links */}
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80 dark:border-slate-800/80"
                    >
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Réseaux &amp; contact direct :
                        </span>
                        <a
                            href={profileData.contact.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-800 dark:bg-midnight-900 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                        >
                            <Linkedin size={15} aria-hidden="true" />
                            <span>LinkedIn</span>
                        </a>
                        <a
                            href={profileData.contact.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-800 dark:bg-midnight-900 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                        >
                            <Github size={15} aria-hidden="true" />
                            <span>GitHub</span>
                        </a>
                        <a
                            href={`mailto:${profileData.contact.email}`}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-800 dark:bg-midnight-900 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                        >
                            <Mail size={15} aria-hidden="true" />
                            <span>{profileData.contact.email}</span>
                        </a>
                    </motion.div>
                </div>

                {/* Portrait & Technical Blueprint Card */}
                <div className="lg:col-span-5">
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.55, delay: 0.1 }}
                        className="relative mx-auto max-w-md"
                    >
                        <div
                            aria-hidden="true"
                            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-blue-600/20 via-sky-400/10 to-indigo-500/20 blur-xl"
                        />

                        <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur-md dark:border-slate-700/70 dark:bg-midnight-900/90 dark:shadow-black/40">
                            <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl bg-slate-200 dark:bg-midnight-800">
                                <img
                                    src={profileData.portraitHero}
                                    alt="Portrait de NASSARAMADJI Nasaire, développeur Full-Stack et étudiant en Master 1 Data Science"
                                    width={520}
                                    height={560}
                                    fetchPriority="high"
                                    loading="eager"
                                    className="h-full w-full object-cover object-top"
                                />
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-midnight-950/85 via-midnight-950/35 to-transparent" />
                                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-midnight-950/75 px-3.5 py-2.5 text-white backdrop-blur-md">
                                    <div className="flex items-center gap-2">
                                        <Terminal
                                            size={16}
                                            aria-hidden="true"
                                            className="text-sky-400"
                                        />
                                        <span className="font-mono text-xs font-medium">
                                            Web · Mobile · API · Cloud · Data
                                        </span>
                                    </div>
                                    <span className="rounded-md bg-sky-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                                        UY1
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-2.5 text-left">
                                <div className="rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-midnight-950/70">
                                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Formation
                                    </p>
                                    <p className="mt-0.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                                        Master 1 Data Science
                                    </p>
                                </div>
                                <div className="rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-midnight-950/70">
                                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Approche
                                    </p>
                                    <p className="mt-0.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                                        End-to-End Engineering
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
