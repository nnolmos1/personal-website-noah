import { useState } from "react";
import { HiMiniArrowTurnRightDown } from "react-icons/hi2";
import { SiGmail } from "react-icons/si";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import StarArt from "./StarArt";
import Starfield from "./Starfield";
import Typewriter from "./Typewriter";


export default function Hero() {
    const [descriptionEntering, setDescriptionEntering] = useState(false);

    return (
        <div className="hero-section">
            <Starfield />
            <div id="hero" className="hero">
                <section id="hero-left">
                    <h2 id="hero-heading"> HI, I'M </h2>
                    <h2 id="hero-name"><span> Noah! </span></h2>
                    <p id="hero-description" onAnimationStart={(event) => {
                        if (event.target === event.currentTarget) setDescriptionEntering(true);
                    }}> <Typewriter entranceStarted={descriptionEntering} /> </p>
                    <p id="hero-subdescription"> Based in Chicago, IL</p>

                    <div id="hero-btns">
                        <a id="herobtn1" className="btn" href="#projects">View My Work <HiMiniArrowTurnRightDown /></a>
                        <a
                            id="herobtn2"
                            className="btn"
                            href="/noaholmos_resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            [RESUME]
                        </a>
                    </div>

                    <div id="hero-socials">
                        <a href="mailto:nnolmos1@gmail.com" target="_blank"><SiGmail /></a>
                        <a href="https://github.com/nnolmos1" target="_blank"><FaGithub /></a>
                        <a href="https://www.linkedin.com/in/noaholmos/" target="_blank"><FaLinkedin /></a>
                    </div>
                </section>

                <section id="hero-right">
                    <StarArt />
                </section>

                <a href="#about" className="scroll-arrow" aria-label="Scroll to About">
                    <svg width="20" height="44" viewBox="0 0 20 44"
                        fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M10 2 V40 M3 33 L10 40 L17 33" />
                    </svg>
                </a>
            </div>
        </div>
    )
}
