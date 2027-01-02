import { useLayoutEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    const navbarRef = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false); {/* State to track whether the mobile menu is open or closed */}
    const [activeSection, setActiveSection] = useState(""); {/* State to track the currently active section based on scroll position */ }

    useLayoutEffect(() => {
        const navbar = navbarRef.current;
        const page = navbar.parentElement;
        const sections = ["about", "experience", "projects", "design", "contact"];
        let cover;

        function measureNavbar() {
            page.style.setProperty("--navbar-height", `${navbar.getBoundingClientRect().height}px`);
        }

        function handleScroll() {
            const nextCover = Math.min(Math.max(window.scrollY / 32, 0), 1);
            if (nextCover !== cover) {
                navbar.style.setProperty("--navbar-cover", `${nextCover * 100}%`);
                cover = nextCover;
            }

            let current = "";

            sections.forEach((id) => {
                const section = document.getElementById(id);

                if (section && section.getBoundingClientRect().top <= 150) {
                    current = id;
                }
                if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 100) {
                current = "contact";
                }
            });

            setActiveSection(current);
        }

        measureNavbar();
        const resizeObserver = new ResizeObserver(measureNavbar);
        resizeObserver.observe(navbar);

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener("scroll", handleScroll);
            page.style.removeProperty("--navbar-height");
            navbar.style.removeProperty("--navbar-cover");
        };
    }, []);     

    return (
        <nav ref={navbarRef} className="navbar">
            <a href="#" id="hero-link">
                 ⌞N.01<span className="faded">MOS</span>⌝
            </a>

            <div id="navbar-links" className={`nav-links ${menuOpen ? "open" : ""}`}>
                <a href="/#about" className={activeSection === "about" ? "active" : ""} onClick={() => setMenuOpen(false)}>ABOUT</a>
                <a href="/#experience" className={activeSection === "experience" ? "active" : ""} onClick={() => setMenuOpen(false)}>EXPERIENCE</a>
                <a href="/#projects" className={activeSection === "projects" ? "active" : ""} onClick={() => setMenuOpen(false)}>PROJECTS</a>
                <a href="/#design" className={activeSection === "design" ? "active" : ""} onClick={() => setMenuOpen(false)}>DESIGN</a>
                <a href="/#contact" className={activeSection === "contact" ? "active" : ""} onClick={() => setMenuOpen(false)}>CONTACT</a>
            </div>

            <ThemeToggle />

            <button
                type="button"
                className="hamburger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
                aria-controls="navbar-links"
                aria-expanded={menuOpen}
            >
                {menuOpen ? "✕" : "☰"}
            </button>

        </nav>
    );
}
