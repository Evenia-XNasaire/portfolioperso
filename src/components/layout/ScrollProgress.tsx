import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function ScrollProgress() {
    const barRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const bar = barRef.current;
        if (!bar) return;

        // Native CSS scroll-timeline handles progress natively on the compositor
        const supportsScrollTimeline =
            typeof CSS !== 'undefined' &&
            CSS.supports &&
            CSS.supports('animation-timeline', 'scroll()');

        if (supportsScrollTimeline || reducedMotion) {
            return;
        }

        let ticking = false;
        const update = () => {
            const doc = document.documentElement;
            const scrollable = doc.scrollHeight - window.innerHeight;
            const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
            bar.style.transform = `scaleX(${ratio})`;
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [reducedMotion]);

    if (reducedMotion) {
        return null;
    }

    return (
        <div
            ref={barRef}
            aria-hidden="true"
            className="scroll-progress-bar"
            style={{ transform: 'scaleX(0)' }}
        />
    );
}

