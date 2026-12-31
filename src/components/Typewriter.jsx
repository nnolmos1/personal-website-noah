import { useEffect, useRef, useState } from "react";

const phrases = [
    "CS + Design Student @ UIC",
    "Aspiring Developer & Digital Designer"
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export default function Typewriter({ entranceStarted }) {
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(reducedMotionQuery).matches);
    const hasStarted = useRef(false);

    useEffect(() => {
        const preference = window.matchMedia(reducedMotionQuery);
        const syncPreference = () => setReducedMotion(preference.matches);
        preference.addEventListener("change", syncPreference);
        syncPreference();
        return () => preference.removeEventListener("change", syncPreference);
    }, []);

    useEffect(() => {
        if (reducedMotion) return;

        const phrase = phrases[index];

        let delay = deleting ? 35 : 65;

        if (!hasStarted.current && !entranceStarted) {
            // Still type if the CSS entrance is unavailable.
            delay = 1300;
        } else if (!deleting && text === phrase) {
            delay = 2000;
        }

        const timer = setTimeout(() => {
            hasStarted.current = true;
            if (!deleting && text === phrase) {
                setDeleting(true);
            } else if (deleting && text === "") {
                setDeleting(false);
                setIndex((index + 1) % phrases.length);
            } else {
                setText(phrase.substring(
                    0, text.length + (deleting ? -1 : 1)
                ));
            }
        }, delay);

        return () => clearTimeout(timer);
    }, [text, index, deleting, reducedMotion, entranceStarted]);

    if (reducedMotion) return <span>{phrases[0]}</span>;

    return (
        <span>
            {text}<span className="typing-cursor"></span>
        </span>
    );
}
