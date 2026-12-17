'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
    const [darkMode, setDarkMode] = useState(false);

    // Cek tema tersimpan saat halaman dibuka
    useEffect(() => {
        const temaTersimpan = localStorage.getItem('tema_katalog');
        if (temaTersimpan === 'dark') {
            setDarkMode(true);
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleTema = () => {
        if (darkMode) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('tema_katalog', 'light');
            setDarkMode(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('tema_katalog', 'dark');
            setDarkMode(true);
        }
    };

    return (
        <button
            onClick={toggleTema}
            aria-label="Ganti Tema"
            className="fixed top-5 right-5 z-40 bg-white dark:bg-gray-800 text-gray-800 dark:text-yellow-300 border border-gray-200 dark:border-gray-700 px-3.5 py-2 rounded-full shadow-md hover:shadow-lg transition-all flex items-center gap-2 text-sm font-semibold cursor-pointer"
        >
            {darkMode ? (
                <>
                    <span>☀️</span>
                    <span className="hidden sm:inline">Mode Terang</span>
                </>
            ) : (
                <>
                    <span>🌙</span>
                    <span className="hidden sm:inline">Mode Gelap</span>
                </>
            )}
        </button>
    );
}
