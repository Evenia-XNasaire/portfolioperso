import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds: string[], defaultId = 'accueil'): string {
    const [activeId, setActiveId] = useState<string>(defaultId);

    useEffect(() => {
        const elements = sectionIds
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

                if (visible.length > 0) {
                    setActiveId(visible[0].target.id);
                }
            },
            {
                rootMargin: '-28% 0px -55% 0px',
                threshold: [0, 0.15, 0.4],
            }
        );

        elements.forEach((el) => observer.observe(el));

        const handleScrollFallback = () => {
            if (window.scrollY < 100) {
                setActiveId(sectionIds[0] ?? defaultId);
            }
        };
        window.addEventListener('scroll', handleScrollFallback, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', handleScrollFallback);
        };
    }, [sectionIds, defaultId]);

    return activeId;
}

