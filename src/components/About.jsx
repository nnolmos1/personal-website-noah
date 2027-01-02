import profilePic from "../images/suit_photo.png";

export default function About() {
    return (
        <section id="about" className="about">

        <h2 className="section-heading" data-reveal=""><span className="section-number">01 / </span> About Me</h2>

        <div className="about-intro">
            <div className="about-text" data-reveal="about">
            <p>Welcome to my site! I'm Noah, a Sophomore at the <span className="bold">University of Illinois Chicago</span> studying <span className="bold">Computer Science + Design.</span> </p>
            <p>Recently I’ve been exploring the worlds of <span className="bold">frontend development</span> & <span className="bold">web design</span>, building things with Figma, React, HTML, CSS, and JavaScript. I'm also a <span className="bold">product designer</span> on the founding team for the UIC Chapter of Hack4Impact, where I get to work with other students to build technology for social good. I'm always looking for opportunities to expand my creative horizons, meet new people, and grow as both a designer and developer.</p>
            <p>Beyond my studies, I enjoy working out, exploring the city, and pursuing my creative interests. I'm drawn to digital art, graphic design, and I've recently been explopring photography.</p>
            </div>

            <div className="about-photo" data-reveal="about">
                <img src={profilePic} alt="Noah Olmos" />
            </div>
        </div>
        {/* <div className="heading-line"></div> */}
        <div className="about-details">
            <div className="education" data-reveal="">
                <div className="subsection-heading">
                    <h3> EDUCATION</h3>
                </div>

                <div className="education-content">
                    <div className="education-text">
                        <div className="school-academics">
                            <h4 className="school-name">University of Illinois Chicago</h4>
                            <p className="degree">B.S. in Computer Science + Design</p>
                            <p className="minor">Minor in Business Analytics</p>
                            <p className="school-standing">
                                <span aria-hidden="true"></span> <strong>4.0 GPA</strong> &bull; Honors College &bull; 2025&ndash;2029
                            </p>
                        </div>

                        <h4 className="honors">Scholarships &amp; Honors</h4>
                        <ul className="school-details" role="list">
                            <li><span aria-hidden="true">&#10022;</span> Chancellor's Fellows Scholar</li>
                            <li><span aria-hidden="true">&#10022;</span> Wentcher Scholar</li>
                        </ul>

                        <h4 className="involvement">Campus Involvement</h4>
                        <ul className="school-details" role="list">
                            <li> &bull; Hack4Impact</li>
                            <li> &bull; ACM Web Dev SIG</li>
                            <li> &bull; AASIA</li>
                        </ul>
                    </div>
                </div>
            </div>


            <div className="skills-section">

                <div className="subsection-heading" data-reveal="">
                    <h3>SKILLS / TOOLS</h3>
                </div>

                <div className="skills-grid">

                    <div className="skill-card" data-reveal="skills">
                        <div className="skill-content">
                            <h4>Development &lt;/&gt;</h4>

                            <div className="skill-tags">
                                <span>HTML</span>
                                <span>CSS</span>
                                <span>JavaScript</span>
                                <span>React</span>
                                <span>C/C++</span>
                                <span>SwiftUI</span>
                                <span>Frontend Development</span>
                                <span>Git/GitHub</span>
                            </div>
                        </div>
                    </div>

                    <div className="skill-card" data-reveal="skills">
                        <div className="skill-content">
                            <h4>Design ✎</h4>

                            <div className="skill-tags">
                                <span>Figma</span>
                                <span>Adobe Photoshop</span>
                                <span>Adobe Illustrator</span>
                                <span>UI/UX</span>
                                <span>Web Design</span>
                                <span>Photography</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="skill-card exploring-card" data-reveal="skills">
                    <div className="skill-content">
                        <h4>Currenty Exploring 🔍︎</h4>

                        <div className="skill-tags">
                            <span>Advanced React</span>
                            <span>p5.js</span>
                            <span>Typography</span>
                            <span>Codex / AI Tools</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
        </section>
    )
}