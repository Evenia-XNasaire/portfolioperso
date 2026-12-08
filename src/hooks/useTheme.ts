import { useState, useEffect, useCallback } from 'react';
import type { ThemeMode } from '../types/portfolio';

const STORAGE_KEY = 'color-scheme';

function getStoredMode(): ThemeMode {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        if (value === 'light' || value === 'dark') {
            return value;
        }
    } catch {
        // Storage unavailable (private mode or blocked)
    }
    return 'system';
}

function getSystemIsDark(): boolean {
    if (typeof window === 'undefined' || !window.matchMedia) {
        return false;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyThemeToDocument(mode: ThemeMode, systemDark: boolean): void {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const content = mode === 'system' ? 'light dark' : mode;
    if (meta) {
        meta.setAttribute('content', content);
    }
    const isDark = mode === 'dark' || (mode === 'system' && systemDark);
    document.documentElement.classList.toggle('dark', isDark);
}

export function useTheme() {
    const [mode, setMode] = useState<ThemeMode>(() => getStoredMode());
    const [systemDark, setSystemDark] = useState<boolean>(() => getSystemIsDark());

    const resolvedTheme: 'light' | 'dark' =
        mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;

    useEffect(() => {
        applyThemeToDocument(mode, systemDark);
    }, [mode, systemDark]);

    useEffect(() => {
        const media = window.matchMedia?.('(prefers-color-scheme: dark)');
        if (!media) return;

        const handleMediaChange = (event: MediaQueryListEvent) => {
            setSystemDark(event.matches);
        };

        media.addEventListener('change', handleMediaChange);

        const handleStorage = (event: StorageEvent) => {
            if (event.key === STORAGE_KEY) {
                setMode(getStoredMode());
            }
        };
        window.addEventListener('storage', handleStorage);

        return () => {
            media.removeEventListener('change', handleMediaChange);
            window.removeEventListener('storage', handleStorage);
        };
    }, []);

    const setThemeMode = useCallback((nextMode: ThemeMode) => {
        setMode(nextMode);
        try {
            if (nextMode === 'system') {
                localStorage.removeItem(STORAGE_KEY);
            } else {
                localStorage.setItem(STORAGE_KEY, nextMode);
            }
        } catch {
            // Ignore storage errors while still applying in-memory theme
        }
    }, []);

    const toggleTheme = useCallback(() => {
        const target: 'light' | 'dark' = resolvedTheme === 'dark' ? 'light' : 'dark';
        const currentSystemIsDark = getSystemIsDark();
        if ((target === 'dark') === currentSystemIsDark) {
            setThemeMode('system');
        } else {
            setThemeMode(target);
        }
    }, [resolvedTheme, setThemeMode]);

    return {
        mode,
        resolvedTheme,
        isDark: resolvedTheme === 'dark',
        setThemeMode,
        toggleTheme,
    };
}

