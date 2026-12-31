import { SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

export default function Contact() {
    return (
        <section id="contact" className="contact">

            <div className="contact-content">
                <div className="contact-top" data-reveal="contact">
                    <div className ="contact-top-left">
                    <h3 className="contact-heading"> <span className="section-number">05 / </span> Get in Touch </h3>
                    <p className="contact-text"> Feel free to reach out! I'm always happy to connect with new people, collaborate on cool projects, or just chat about development and design :) </p>
                    </div>
                    {/* Image or graphic here */}
                </div>
                <div className="contact-icons" data-reveal="contact">
                    <a href="mailto:nnolmos1@gmail.com" target="_blank" rel="noopener noreferrer">
                        <SiGmail />
                    </a>
                    <a href="https://www.linkedin.com/in/noah-olmos-415758371/" target="_blank" rel="noopener noreferrer">
                        <FaLinkedin />
                    </a>
                    <a href="https://github.com/nnolmos1" target="_blank" rel="noopener noreferrer">
                        <FaGithub />
                    </a>
                </div>
                <div className="contact-botton" data-reveal="contact">
                    <p className="contact-email"> nnolmos1@gmail.com </p>
                    <p className="footer-text"> <span className="cpy">&copy;</span> 2026 Noah Olmos · N.01</p>   
                </div>
                {/* <p className="faded"> Roblox: HiWintry </p> */}
            </div>
        </section>
    )
}