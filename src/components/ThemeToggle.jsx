import { useEffect, useId, useState } from "react";

export default function ThemeToggle() {
    const iconId = useId();
    const moonMaskId = `${iconId}-moon`;
    const constellationId = `${iconId}-constellation`;
    const [theme, setTheme] = useState(
        () => localStorage.getItem("theme") || "dark"
    );

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);
    
    function toggleTheme() {
        setTheme(theme === "dark" ? "light" : "dark");
    }

    return (
        <button 
            className={`theme-toggle ${theme}`}
            onClick={toggleTheme}
            role="switch"
            aria-label="Dark mode"
            aria-checked={theme === "dark"}
        >
            <span className="theme-toggle-track" aria-hidden="true">
                <svg className="theme-toggle-stars" viewBox="0 0 72 32" fill="currentColor">
                    <defs>
                        <g id={constellationId}>
                            <path d="M14 6c0 3 2 5 5 5-3 0-5 2-5 5 0-3-2-5-5-5 3 0 5-2 5-5Z" />
                            <path d="M29 12c0 1.7 1.3 3 3 3-1.7 0-3 1.3-3 3 0-1.7-1.3-3-3-3 1.7 0 3-1.3 3-3Z" opacity=".65" />
                            <circle cx="9" cy="23" r=".7" />
                            <circle cx="23" cy="23" r="1" opacity=".8" />
                        </g>
                    </defs>
                    <use className="theme-toggle-stars-dark" href={`#${constellationId}`} />
                    <use className="theme-toggle-stars-light" href={`#${constellationId}`} transform="translate(72 0) scale(-1 1)" />
                </svg>

                <span className="theme-toggle-thumb">
                    <svg viewBox="0 0 48 48" width="21" height="21">
                        <defs>
                            <mask id={moonMaskId}>
                                <rect width="48" height="48" fill="white" />
                                <circle className="moon-cutout" cx="32" cy="16" r="13" fill="black" />
                            </mask>
                        </defs>
                        <circle className="sun-core" cx="24" cy="24" r="10" fill="currentColor" mask={`url(#${moonMaskId})`} />
                        <g className="sun-rays" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M24 4v5 M24 39v5
                                     M4 24h5 M39 24h5
                                     M10 10l4 4 M34 34l4 4
                                     M10 38l4-4 M34 14l4-4" />
                        </g>
                    </svg>
                </span>
            </span>
        </button>
    );
}


