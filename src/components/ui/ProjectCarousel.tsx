import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { ProjectMedia } from '../../types/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ProjectCarouselProps {
    slides: ProjectMedia[];
    projectTitle: string;
    aspectClassName?: string;
    imageFit?: 'cover' | 'contain';
    intervalMs?: number;
    staggerDelayMs?: number;
    showThumbnails?: boolean;
    onOpenDetails?: () => void;
}

export function ProjectCarousel({
    slides,
    projectTitle,
    aspectClassName = 'aspect-[16/10]',
    imageFit = 'cover',
    intervalMs = 4000,
    staggerDelayMs = 0,
    showThumbnails = false,
    onOpenDetails,
}: ProjectCarouselProps) {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const [userPaused, setUserPaused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const containerRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = useReducedMotion();

    const total = slides.length;
    const activeIndex = total > 0 ? index % total : 0;
    const currentSlide = slides[activeIndex];

    const isAutoPlaying =
        total > 1 && !userPaused && !isHovered && isVisible && !prefersReducedMotion;

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            (entries) => {
                setIsVisible(entries[0]?.isIntersecting ?? true);
            },
            { threshold: 0.2 }
        );
        observer.observe(el);

        const onVisibility = () => {
            if (document.hidden) setIsVisible(false);
            else setIsVisible(true);
        };
        document.addEventListener('visibilitychange', onVisibility);

        return () => {
            observer.disconnect();
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, []);

    useEffect(() => {
        setIndex(0);
    }, [projectTitle]);

    useEffect(() => {
        if (!isAutoPlaying) return;

        let intervalId = 0;
        const timeoutId = window.setTimeout(() => {
            intervalId = window.setInterval(() => {
                setDirection(1);
                setIndex((prev) => (prev + 1) % total);
            }, intervalMs);
        }, staggerDelayMs);

        return () => {
            window.clearTimeout(timeoutId);
            if (intervalId) window.clearInterval(intervalId);
        };
    }, [isAutoPlaying, intervalMs, staggerDelayMs, total]);

    const goNext = () => {
        if (total <= 1) return;
        setDirection(1);
        setIndex((prev) => (prev + 1) % total);
    };

    const goPrev = () => {
        if (total <= 1) return;
        setDirection(-1);
        setIndex((prev) => (prev - 1 + total) % total);
    };

    const goTo = (targetIdx: number) => {
        if (targetIdx === activeIndex) return;
        setDirection(targetIdx > activeIndex ? 1 : -1);
        setIndex(targetIdx);
    };

    if (!currentSlide) return null;

    return (
        <div
            ref={containerRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="flex flex-col"
        >
            {/* Image Stage */}
            <div
                className={`relative overflow-hidden bg-slate-200 dark:bg-midnight-800 ${aspectClassName}`}
            >
                <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                    <motion.img
                        key={currentSlide.src}
                        src={currentSlide.src}
                        alt={currentSlide.alt}
                        custom={direction}
                        initial={
                            prefersReducedMotion
                                ? { opacity: 1 }
                                : { opacity: 0, x: direction > 0 ? 40 : -40, scale: 1.015 }
                        }
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={
                            prefersReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, x: direction > 0 ? -40 : 40 }
                        }
                        transition={{
                            duration: prefersReducedMotion ? 0 : 0.45,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        loading="lazy"
                        onClick={onOpenDetails}
                        className={`absolute inset-0 h-full w-full ${
                            imageFit === 'contain'
                                ? 'object-contain bg-slate-950/90 p-1'
                                : 'object-cover object-top'
                        } ${onOpenDetails ? 'cursor-pointer' : ''}`}
                    />
                </AnimatePresence>

                {/* Subtle animated progress bar at bottom edge of image when auto-playing */}
                {total > 1 && !prefersReducedMotion && (
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1 bg-slate-950/20"
                    >
                        {isAutoPlaying && (
                            <motion.div
                                key={`${projectTitle}-${activeIndex}`}
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                    duration: intervalMs / 1000,
                                    ease: 'linear',
                                }}
                                className="h-full w-full origin-left bg-gradient-to-r from-blue-500 to-sky-400"
                            />
                        )}
                    </div>
                )}
            </div>

            {/* Control Bar & Caption (outside image so logos/text are never obscured) */}
            {total > 1 && (
                <div className="border-t border-slate-200/80 bg-slate-50/90 px-3.5 py-2.5 dark:border-slate-800 dark:bg-midnight-950/90">
                    <div className="flex items-center justify-between gap-2">
                        <p className="min-w-0 truncate text-xs font-medium text-slate-600 dark:text-slate-300">
                            {currentSlide.caption}
                        </p>

                        <div className="flex shrink-0 items-center gap-1.5">
                            <span className="mr-1 font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                {activeIndex + 1}/{total}
                            </span>

                            <button
                                type="button"
                                onClick={goPrev}
                                aria-label={`Image précédente de ${projectTitle}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-midnight-900 dark:text-slate-200 dark:hover:border-sky-400"
                            >
                                <ChevronLeft size={15} aria-hidden="true" />
                            </button>

                            <button
                                type="button"
                                onClick={() => setUserPaused((p) => !p)}
                                aria-label={
                                    userPaused
                                        ? `Reprendre le défilement automatique de ${projectTitle}`
                                        : `Mettre en pause le défilement automatique de ${projectTitle}`
                                }
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-midnight-900 dark:text-slate-200 dark:hover:border-sky-400"
                            >
                                {userPaused ? (
                                    <Play size={14} aria-hidden="true" />
                                ) : (
                                    <Pause size={14} aria-hidden="true" />
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={goNext}
                                aria-label={`Image suivante de ${projectTitle}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-midnight-900 dark:text-slate-200 dark:hover:border-sky-400"
                            >
                                <ChevronRight size={15} aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    {showThumbnails && (
                        <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1">
                            {slides.map((slide, idx) => {
                                const selected = idx === activeIndex;
                                return (
                                    <button
                                        key={slide.src}
                                        type="button"
                                        onClick={() => goTo(idx)}
                                        aria-label={`Afficher capture ${idx + 1}: ${slide.caption}`}
                                        className={`h-11 w-18 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                                            selected
                                                ? 'border-blue-600 ring-2 ring-blue-500/25 dark:border-sky-400 dark:ring-sky-400/25'
                                                : 'border-slate-200 opacity-70 hover:opacity-100 dark:border-slate-800'
                                        }`}
                                    >
                                        <img
                                            src={slide.src}
                                            alt=""
                                            loading="lazy"
                                            className="h-full w-full object-cover object-top"
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
