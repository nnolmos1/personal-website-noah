import { useState, useEffect } from "react";

export default function ThemeToggle() {
    const [theme, setTheme] = useState(
        () => localStorage.getItem("theme") || "dark"
    );

//Apply and save the selected theme 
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
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
            {/* Theme toggle icon svg*/}
            <svg viewBox="0 0 48 48" width="28" height="28">
                <defs>
                    <mask id="moon-mask">
                        <rect width="48" height="48" fill="white" />
                        <circle
                            className="moon-cutout"
                            cx="32"
                            cy="16"
                            r="13"
                            fill="black"
                        />
                    </mask>
                </defs>

                <circle
                    className="sun-core"
                    cx="24"
                    cy="24"
                    r="10"
                    fill="currentColor"
                    mask="url(#moon-mask)"
                />

                <g className="sun-rays"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                >
                    <path d="M24 4v5 M24 39v5
                             M4 24h5 M39 24h5
                             M10 10l4 4 M34 34l4 4
                             M10 38l4-4 M34 14l4-4" />
                </g>
            </svg>
        </button>
    );
}


