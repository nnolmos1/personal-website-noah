
export default function About() {
    return (
        <section id="about" className="about">

        <h2 className="section-heading"><span className="section-number">01 / </span> About Me</h2>

        <div className="about-intro">
            <div className="about-text">
            <p>Welcome to my site! I'm Noah, a Sophomore at the <span className="bold">University of Illinois Chicago</span> studying <span className="bold">Computer Science + Design.</span> </p>
            <p>Recently I’ve been exploring the worlds of <span className="bold">frontend development</span> & <span className="bold">web design</span>, building things with Figma, React, HTML, CSS, and JavaScript. I'm also a <span className="bold">product designer</span> on the founding team for the UIC Chapter of Hack4Impact, where I get to work with other students to use technology for social good. I'm always looking for opportunities to expand my creative horizons, meet new people, and grow as both a designer and developer.</p>
            <p>Beyond my studies, I really enjoy working out, exploring the city, and pursuing my creative interests. I'm drawn to all things digital media and I've recently been explopring photography.</p>
            </div>

            <div className="about-photo">
                <img src="./src/images/suit_photo.png" alt="Noah Olmos" />
            </div>
        </div>
        {/* <div className="heading-line"></div> */}
        <div className="about-details">
            <div className="education">
                <div className="subsection-heading">
                    <h3> EDUCATION</h3>
                </div>

                <div className="education-content">
                    <div className="education-text">
                        <p className="school-name">University of Illinois Chicago</p>
                        <p className="degree">B.S. in Computer Science + Design</p>
                        <p className="minor">Minor in Business Analytics </p>
                        <p className="expected-grad">2025–2029 ✦ 4.0 GPA</p>

                        <p className="honors">Honors / Achivements</p>
                        <div className="school-details">
                            <p>Honors College </p>
                            <p>Chancellor's Fellows Scholar</p>
                            <p>Wentcher Scholar</p>
                        </div>

                        <p className="involvement">Involvement</p>
                        <div className="school-involvement">
                            <div className="school-details">
                                <p>ACM Web Dev SIG • AASIA • Hack4Impact </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className="skills-section">

                <div className="subsection-heading">
                    <h3>SKILLS / TOOLS</h3>
                </div>

                <div className="skills-grid">

                    <div className="skill-card">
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

                    <div className="skill-card">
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

                <div className="skill-card exploring-card">
                    <div className="skill-content">
                        <h4>Currenty Exploring 🔍︎</h4>

                        <div className="skill-tags">
                            <span>Advanced React</span>
                            <span>p5.js</span>
                            <span>Typography</span>
                            <span>AI Tools</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
        </section>
    )
}