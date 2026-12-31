import { useLayoutEffect, useRef } from "react";

export default function useScrollReveal() {
    const containerRef = useRef(null);

    useLayoutEffect(() => {
        if (typeof window.IntersectionObserver !== "function" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const targets = containerRef.current.querySelectorAll("[data-reveal]");
        let observer;

        try {
            observer = new window.IntersectionObserver((entries) => {
                // Stagger only related items entering together, even in a single-column layout.
                const groupCounts = new Map();

                for (const { isIntersecting, target } of entries) {
                    if (!isIntersecting) continue;

                    const group = target.dataset.reveal;
                    if (group) {
                        const count = groupCounts.get(group) ?? 0;
                        target.style.setProperty("--reveal-delay", `${Math.min(count, 3) * 100}ms`);
                        groupCounts.set(group, count + 1);
                    }

                    target.dataset.revealState = "visible";
                    observer.unobserve(target);
                }
            }, { rootMargin: "0px 0px 72px 0px" });

            for (const target of targets) observer.observe(target);
        } catch {
            observer?.disconnect();
            return;
        }

        for (const target of targets) target.dataset.revealState = "pending";

        return () => {
            observer.disconnect();
            for (const target of targets) {
                delete target.dataset.revealState;
                target.style.removeProperty("--reveal-delay");
            }
        };
    }, []);

    return containerRef;
}
