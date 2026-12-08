import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../../data/profile';
import { navItems } from './Navbar';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-slate-200/80 bg-white py-14 dark:border-slate-800/80 dark:bg-midnight-950">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-3">
                            <img
                                src={profileData.portraitAvatar}
                                alt="NASSARAMADJI Nasaire"
                                width={40}
                                height={40}
                                loading="lazy"
                                className="h-10 w-10 rounded-xl object-cover object-center ring-2 ring-blue-600/30 dark:ring-sky-400/40"
                            />
                            <div>
                                <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                                    {profileData.fullName}
                                </p>
                                <p className="font-mono text-xs text-blue-700 dark:text-sky-400">
                                    {profileData.mainRoleTitle}
                                </p>
                            </div>
                        </div>

                        <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            « {profileData.footerTagline} »
                        </p>
                    </div>

                    <nav
                        aria-label="Navigation pied de page"
                        className="md:col-span-4"
                    >
                        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Navigation
                        </p>
                        <ul className="grid grid-cols-2 gap-2 text-sm">
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <a
                                        href={`#${item.id}`}
                                        className="inline-flex min-h-[36px] items-center font-medium text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-sky-400"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="md:col-span-3">
                        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Liens directs
                        </p>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a
                                    href="#projets"
                                    className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-slate-700 hover:text-blue-700 dark:text-slate-200 dark:hover:text-sky-400"
                                >
                                    <span>Découvrir mes projets</span>
                                    <ArrowUpRight size={14} aria-hidden="true" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href={profileData.contact.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[36px] items-center gap-2 font-medium text-slate-700 hover:text-blue-700 dark:text-slate-200 dark:hover:text-sky-400"
                                >
                                    <Linkedin size={15} aria-hidden="true" />
                                    <span>LinkedIn</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={profileData.contact.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[36px] items-center gap-2 font-medium text-slate-700 hover:text-blue-700 dark:text-slate-200 dark:hover:text-sky-400"
                                >
                                    <Github size={15} aria-hidden="true" />
                                    <span>GitHub</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`mailto:${profileData.contact.email}`}
                                    className="inline-flex min-h-[36px] items-center gap-2 break-all font-medium text-slate-700 hover:text-blue-700 dark:text-slate-200 dark:hover:text-sky-400"
                                >
                                    <Mail size={15} aria-hidden="true" />
                                    <span>{profileData.contact.email}</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={profileData.cv.url}
                                    download={profileData.cv.fileName}
                                    className="inline-flex min-h-[36px] items-center gap-2 font-medium text-blue-700 hover:underline dark:text-sky-400"
                                >
                                    <Download size={15} aria-hidden="true" />
                                    <span>{profileData.cv.label}</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800/80 dark:text-slate-400">
                    <p>
                        © {currentYear} {profileData.fullName}. Tous droits réservés.
                    </p>
                    <p className="font-mono">
                        {profileData.location} (Tchad)· Spring Boot, Next.js, React, Laravel, PostgreSQL, &amp; Vite
                    </p>
                </div>
            </div>
        </footer>
    );
}

