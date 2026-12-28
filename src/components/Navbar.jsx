import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false); {/* State to track whether the mobile menu is open or closed */}
    const [activeSection, setActiveSection] = useState(""); {/* State to track the currently active section based on scroll position */ }

    useEffect(() => {
        const sections = ["about", "experience", "projects", "design", "contact"];

        function handleScroll() {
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

        handleScroll();
        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);     

    return (
        <nav className="navbar">
            <a href="#" id="hero-link">
                 [ N.01 ]<span className="faded"></span>
            </a>

            {/* Mobile hamburger button */}
            <button
                className="hamburger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            <div className={`nav-links ${menuOpen ? "open" : ""}`}>
                <a href="/#about" className={activeSection === "about" ? "active" : ""} onClick={() => setMenuOpen(false)}>ABOUT</a>
                <a href="/#experience" className={activeSection === "experience" ? "active" : ""} onClick={() => setMenuOpen(false)}>EXPERIENCE</a>
                <a href="/#projects" className={activeSection === "projects" ? "active" : ""} onClick={() => setMenuOpen(false)}>PROJECTS</a>
                <a href="/#design" className={activeSection === "design" ? "active" : ""} onClick={() => setMenuOpen(false)}>DESIGN</a>
                <a href="/#contact" className={activeSection === "contact" ? "active" : ""} onClick={() => setMenuOpen(false)}>CONTACT</a>
            </div>

            <ThemeToggle />

        </nav>
    );
}