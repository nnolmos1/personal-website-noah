import { useState, useEffect } from "react";

const phrases = [
    "CS + Design Student @ UIC",
    "Aspiring Developer & Digital Designer"
];

export default function Typewriter() {
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const phrase = phrases[index];

        let delay = deleting ? 35 : 65;

        if (!deleting && text === phrase) {
            delay = 2000;
        }

        const timer = setTimeout(() => {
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
    }, [text, index, deleting]);

    return (
        <span>
            {text}<span className="typing-cursor"></span>
        </span>
    );
}