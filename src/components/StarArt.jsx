import { useEffect, useRef } from 'react';
import p5 from "p5";

export default function StarArt() {

    // Reference to the HTML div that will contain the p5.js canvas
    const container = useRef(null);

    // Run the p5.js sketch when the React component mounts
    useEffect(() => {
        const sketch = (p) => {
            let points = []; // Array to hold original cords of each particle

            p.setup = () => { // Runs once sketch is initialized
                p.createCanvas(450, 450); //create canvas
                p.noStroke(); //rmove outlines from shapes

                p.textFont("monospace");
                p.textSize(9);
                p.textAlign(p.CENTER, p.CENTER);

                //Generate particles inside a four-pointed star shape
                //Loop through possible x and y coordinates 
                // The increment of 6 controls the spacing between particles
                for (let x = -210; x <= 210; x +=6) {
                    for (let y = -180; y <= 180; y +=6) {
                        // Mathematical condition to determine whether a cord falls inside the curved star shape

                        // Determine whether the particle is inside the star
                        let star = Math.sqrt(Math.abs(x / 180)) +
                                Math.sqrt(Math.abs(y / 180)) < 1;

                        // Rotate the ring by -20 degrees
                        let angle = -Math.PI / 9;

                        let u = x * Math.cos(angle) + y * Math.sin(angle);
                        let v = -x * Math.sin(angle) + y * Math.cos(angle);

                        // Calculate the elliptical ring shape
                        let ringDistance = Math.hypot(u / 200, v / 48);

                        // Vary the thickness around the ring
                        let ringAngle = Math.atan2(v / 48, u / 195);
                        let thickness = 0.035 + 0.085 * 
                                        (1 + Math.sin(ringAngle)) / 2;

                        // Determine whether the particle is inside the ring
                        let ring = Math.abs(ringDistance - 1) < thickness;

                        // Store particles belonging to either shape
                        if (star || ring) {
                            points.push({
                                x,
                                y,
                                char: p.random(["0", "+", "*", ";", "1"])
                            });
                        }
                    }
                }
            };

            // Runs continously to animate the sketch
            p.draw = () => {

                p.clear(); // Clear prev frame and keep background transparent
                p.translate(p.width / 2, p.height / 2); // Move coord origin (0, 0) to center of the canvas

                let t = p.millis() * 0.0015;

                // p.drawingContext.shadowBlur = 5;
                // p.drawingContext.shadowColor = "rgba(241, 245, 249, 0.7)";

                const starColor = getComputedStyle(document.documentElement)
    .getPropertyValue("--text").trim();

                // Loop thru every particle in the star
                points.forEach(({x,y, char}) => {

                    
                    // Calculate the horizontal and vertical differences
                    // between the particle and the mouse position
                    // Adjust mouse coordinates to match the centered origin
                    let dx = x - (p.mouseX - p.width / 2);
                    let dy = y - (p.mouseY - p.height / 2);

                    // Calculate the distance between the particle and mouse
                    // using the Pythagorean theorem
                    let distance = Math.hypot(dx, dy);

                    // Calculate how strongly the mouse repels the particle
                    // 150 = radius of mouse interaction
                    // 25 = maximum displacement of a particle
                    // Math.max prevents the force from becoming negative
                    // Math.pow raises the result to the power of 2
                    let force = Math.pow(Math.max(0, 1 - distance / 150), 2) * 25;
                    // Calculate the angle pointing away from the mouse
                    let angle = Math.atan2(dy, dx);

                    // Set particle color to off-white
                    p.fill(starColor);

                    let warpX = Math.sin(y * 0.025 + t) * 2;
                    let warpY = Math.cos(x * 0.025 + t) * 2;

                    // Draw the particle at its displaced position
                    // Cosine determines horizontal displacement
                    // Sine determines vertical displacement
                    // 2.5 determines the diameter of each particle
                    p.text(
                        char,
                        x + Math.cos(angle) * force + warpX,
                        y + Math.sin(angle) * force + warpY
                    );
                });
            };
        };  

        // Createa a new p5.js instance inside the reference html div
        const instance = new p5(sketch, container.current);

        // Remove the sketch when React component unmounts to prevent duplicate canvases and memory leaks
        return () => {
            instance.remove();
            container.current?.replaceChildren();
        };


    }, []); //Empty dependency array ensure this effect runs only once when the component mounts 

    // Render the container where the p5.js canvas will appear
    return <div ref={container} className="star-art" />;
}