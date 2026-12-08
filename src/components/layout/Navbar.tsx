import { useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { profileData } from '../../data/profile';
import { ThemeToggle } from '../ui/ThemeToggle';

export interface NavItem {
    id: string;
    label: string;
}

export const navItems: NavItem[] = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'a-propos', label: 'À propos' },
    { id: 'competences', label: 'Compétences' },
    { id: 'projets', label: 'Projets' },
    { id: 'formation', label: 'Formation' },
    { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
    activeSection: string;
    isDark: boolean;
    onToggleTheme: () => void;
}

export function Navbar({ activeSection, isDark, onToggleTheme }: NavbarProps) {
    const drawerRef = useRef<HTMLDialogElement>(null);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const openDrawer = () => {
        const dialog = drawerRef.current;
        if (!dialog || dialog.open) return;
        dialog.showModal();
        setDrawerOpen(true);
    };

    const closeDrawer = () => {
        const dialog = drawerRef.current;
        if (!dialog || !dialog.open) return;
        dialog.close();
        setDrawerOpen(false);
    };

    const handleDrawerClick = (event: React.MouseEvent<HTMLDialogElement>) => {
        if (event.target === drawerRef.current) {
            closeDrawer();
        }
    };

    return (
        <>
            <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-offwhite/85 backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-midnight-950/85">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
                    <a
                        href="#accueil"
                        className="group inline-flex min-h-[44px] items-center gap-3 rounded-xl pr-2 text-slate-900 dark:text-slate-50"
                    >
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-midnight-800 via-blue-700 to-sky-500 font-display text-sm font-extrabold tracking-tight text-white shadow-md shadow-blue-600/20">
                            {profileData.brandMonogram}
                        </span>
                        <span className="flex flex-col leading-tight">
                            <span className="font-display text-sm font-bold tracking-tight sm:text-base">
                                NASSARAMADJI
                            </span>
                            <span className="font-mono text-[11px] font-medium text-blue-700 dark:text-sky-400">
                                Nasaire · Dev &amp; Data
                            </span>
                        </span>
                    </a>

                    <nav
                        aria-label="Navigation principale"
                        className="scrollspy-nav hidden items-center gap-1 rounded-2xl border border-slate-200/90 bg-white/80 p-1.5 shadow-sm lg:flex dark:border-slate-800 dark:bg-midnight-900/80"
                    >
                        {navItems.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    aria-current={isActive ? 'true' : undefined}
                                    className={`scrollspy-link relative rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                                        isActive
                                            ? 'nav-active-pill bg-blue-600 text-white shadow-sm shadow-blue-600/25 dark:bg-sky-500/20 dark:text-sky-300 dark:ring-1 dark:ring-sky-400/40'
                                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-midnight-800 dark:hover:text-white'
                                    }`}
                                >
                                    {item.label}
                                </a>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-2.5">
                        <a
                            href={profileData.cv.url}
                            download={profileData.cv.fileName}
                            className="hidden min-h-[44px] items-center gap-2 rounded-xl border border-blue-600/25 bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700 sm:inline-flex dark:border-sky-400/30 dark:bg-sky-500 dark:text-midnight-950 dark:hover:bg-sky-400"
                        >
                            <Download size={16} aria-hidden="true" />
                            <span>CV PDF</span>
                        </a>

                        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

                        <button
                            type="button"
                            onClick={openDrawer}
                            aria-label="Ouvrir le menu de navigation"
                            aria-expanded={drawerOpen}
                            aria-controls="mobile-navigation-drawer"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 text-slate-800 shadow-sm transition-colors hover:bg-slate-100 lg:hidden dark:border-slate-700/80 dark:bg-midnight-800/90 dark:text-slate-100 dark:hover:bg-midnight-700"
                        >
                            <Menu size={20} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </header>

            <dialog
                ref={drawerRef}
                id="mobile-navigation-drawer"
                aria-label="Menu de navigation mobile"
                onClick={handleDrawerClick}
                onClose={() => setDrawerOpen(false)}
                className="backdrop:bg-midnight-950/75 fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-[min(22rem,88dvw)] max-w-none rounded-none rounded-l-3xl border-l border-slate-200 bg-white p-0 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-midnight-900 dark:text-slate-100"
            >
                <div className="flex h-full flex-col justify-between p-6">
                    <div>
                        <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                            <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                                Navigation
                            </span>
                            <button
                                type="button"
                                autoFocus
                                onClick={closeDrawer}
                                aria-label="Fermer le menu"
                                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-midnight-800"
                            >
                                <X size={20} aria-hidden="true" />
                            </button>
                        </div>

                        <nav aria-label="Menu mobile">
                            <ul className="space-y-2">
                                {navItems.map((item) => {
                                    const isActive = activeSection === item.id;
                                    return (
                                        <li key={item.id}>
                                            <a
                                                href={`#${item.id}`}
                                                onClick={closeDrawer}
                                                aria-current={isActive ? 'true' : undefined}
                                                className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                                                    isActive
                                                        ? 'bg-blue-600 text-white dark:bg-sky-500/20 dark:text-sky-300 dark:ring-1 dark:ring-sky-400/40'
                                                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-midnight-800'
                                                }`}
                                            >
                                                <span>{item.label}</span>
                                                <span
                                                    aria-hidden="true"
                                                    className="font-mono text-xs opacity-60"
                                                >
                                                    #{item.id}
                                                </span>
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>
                    </div>

                    <div className="space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                        <a
                            href={profileData.cv.url}
                            download={profileData.cv.fileName}
                            onClick={closeDrawer}
                            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 dark:bg-sky-500 dark:text-midnight-950 dark:hover:bg-sky-400"
                        >
                            <Download size={18} aria-hidden="true" />
                            <span>{profileData.cv.label}</span>
                        </a>
                        <p className="text-center font-mono text-xs text-slate-500 dark:text-slate-400">
                            {profileData.location}
                        </p>
                    </div>
                </div>
            </dialog>
        </>
    );
}
