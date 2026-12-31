import ProjectCard from "./ProjectCard";
import oliveImg from "../images/olive_img.jpg";
import insurelitImg from "../images/insurelit_img.jpg";
import noImg from "../images/noimage.png";

export default function Projects() {
    return (
        <section id="projects" className="projects">
            <h2 className="section-heading" data-reveal=""> <span className="section-number">03 / </span> Projects </h2>

            <p className="section-subheading" data-reveal=""> A mix of highlighted experiences, coursework, and personal projects I have worked on.</p>

            <div className="heading-divider" data-reveal="">
                <span className="divider-line"></span>
            </div>

            <div className="projects-grid"> 
                <ProjectCard
                    title="Olive - iOS"
                    description="AI-powered nutrition assistant designed to help people with navigating dietary restrictions."
                    image={oliveImg}
                    tags={["SwiftUI", "Figma", "AI", "Mobile Design"]}
                    link="https://github.com/nnolmos1/OliveIOS"
                />

                <ProjectCard
                    title="Erie House Website"
                    description="Website redesign project for Erie Neighborhood House, a Chicago nonprofit organization."
                    image={noImg}
                    tags={["Product Design", "UX Research", "Web Design", "Wordpress" ]}
                    link="#"
                />

                {/* <ProjectCard
                    title="Erie Website Redesign"
                    description="Website redesign project for a Chicago nonprofit organization."
                    image="/your-image-here.png"
                    tags={["Figma", "UI/UX", "Wireframing"]}
                    link="#"
                    featured={true}
                /> */}

                <ProjectCard
                    title="InsureLit - iOS"
                    description="Health & insurance literacy app designed to help users navigate the complexities of healthcare."
                    image={insurelitImg}
                    tags={["SwiftUI", "UI/UX", "Figma", "Mobile Design"]}
                    link="https://github.com/ishaanvi862/HealthLiteracyApp"
                />

                <ProjectCard
                    title="Personal Website"
                    description="Designed my own website in Figma and built it from scratch using HTML, CSS, JavaScript, and React. More updates to come!!"
                    image={noImg}
                    tags={["Figma", "React", "Web Design", "Frontend Development"]}
                    link="#"
                />

                <ProjectCard
                    title="ClubConnect"
                    description="React-based dashboard helping UIC students discover, organize, and track campus clubs and activities."
                    image={noImg}
                    tags={["Web Development", "React", "Figma"]}
                    link="https://github.com/SIG-WebDev-Fall-2026/ClubConnect"
                />

                {/* <ProjectCard
                    title="InsureLit"
                    description="Health & Insurance Literacy app designed to help users navigate the complexities of healthcare."
                    image={noImg}
                    tags={["Figma", "UI/UX", "Frontend"]}
                    link="#"
                /> */}
            </div>
        </section>
    )
}