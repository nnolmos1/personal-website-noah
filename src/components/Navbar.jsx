import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false); {/* State to track whether the mobile menu is open or closed */}

    return (
        <nav className="navbar">
            <a href="#" id="hero-link">
                N.01<span className="faded">MOS</span>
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
                <a href="/#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
                <a href="/#experience" onClick={() => setMenuOpen(false)}>EXPERIENCE</a>
                <a href="/#projects" onClick={() => setMenuOpen(false)}>WORK</a>
                {/* <a href="/#design" onClick={() => setMenuOpen(false)}>DESIGN</a> */}
                <a href="/#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
                <ThemeToggle />
            </div>
        </nav>
    );
}