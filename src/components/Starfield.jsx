import { useEffect, useRef } from "react";

const particleGroups = [
    { symbols: [""], count: 32, mobileCount: 14 },
    { symbols: ["+", ";", "×", "•", "0", "1"], count: 16, mobileCount: 8 },
    { symbols: ["✦", "✧"], count: 6, mobileCount: 2 },
];

// Sample each position independently at module load so clusters and gaps can form naturally.
const particles = particleGroups.flatMap(({ symbols, count, mobileCount }, groupIndex) =>
    Array.from({ length: count }, (_, index) => {
        const symbol = symbols[index % symbols.length];
        const duration = 8 + Math.random() * 7;
        const direction = Math.random() * 2 * Math.PI;
        const distance = 3 + Math.random() * 5;

        return {
            id: `${groupIndex}-${index}`,
            symbol,
            desktopOnly: index >= mobileCount,
            style: {
                left: `${2 + Math.random() * 94}%`,
                top: `${2 + Math.random() * 94}%`,
                "--star-size": `${symbol ? 10 + Math.random() * 5 : 2 + Math.random() * 2}px`,
                "--star-opacity": 0.35 + Math.random() * 0.25,
                "--star-duration": `${duration}s`,
                "--star-delay": `${-Math.random() * duration}s`,
                "--star-drift-x": `${Math.cos(direction) * distance}px`,
                "--star-drift-y": `${Math.sin(direction) * distance}px`,
            },
        };
    })
);

const repulsionQuery = "(width > 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const repulsionRadius = 138;
const maxDisplacement = 26;

function enableRepulsion(field, hero) {
    const points = Array.from(field.children, (element) => ({
        element,
        left: parseFloat(element.style.left) / 100,
        top: parseFloat(element.style.top) / 100,
        halfWidth: element.offsetWidth / 2,
        halfHeight: element.offsetHeight / 2,
        x: 0,
        y: 0,
    }));

    let cursor = null;
    let frame = 0;
    let lastFrameTime = null;

    function requestFrame() {
        if (!frame) frame = requestAnimationFrame(update);
    }

    function followHeroPosition() {
        if (cursor) requestFrame();
    }

    function update(time) {
        frame = 0;
        const elapsed = lastFrameTime === null ? 16.7 : Math.min(time - lastFrameTime, 50);
        const blend = 1 - Math.exp(-elapsed / 85);
        lastFrameTime = time;
        let moving = false;

        const bounds = cursor ? field.getBoundingClientRect() : null;
        const cursorX = cursor ? cursor.x - bounds.left : 0;
        const cursorY = cursor ? cursor.y - bounds.top : 0;
        if (bounds && (cursorX < 0 || cursorX > bounds.width || cursorY < 0 || cursorY > bounds.height)) {
            cursor = null;
        }

        for (const point of points) {
            let targetX = 0;
            let targetY = 0;

            if (cursor) {
                const dx = point.left * bounds.width + point.halfWidth - cursorX;
                const dy = point.top * bounds.height + point.halfHeight - cursorY;
                const distanceSquared = dx * dx + dy * dy;

                if (distanceSquared < repulsionRadius * repulsionRadius) {
                    const distance = Math.sqrt(distanceSquared);
                    const strength = maxDisplacement * (1 - distance / repulsionRadius) ** 2;
                    targetX = distance ? dx / distance * strength : strength;
                    targetY = distance ? dy / distance * strength : 0;
                }
            }

            const deltaX = targetX - point.x;
            const deltaY = targetY - point.y;
            if (deltaX === 0 && deltaY === 0) continue;

            if (deltaX * deltaX + deltaY * deltaY < 0.01) {
                point.x = targetX;
                point.y = targetY;
            } else {
                point.x += deltaX * blend;
                point.y += deltaY * blend;
                moving = true;
            }

            // Individual CSS translate composes with the keyframed transform.
            point.element.style.translate = point.x || point.y ? `${point.x}px ${point.y}px` : "";
        }

        if (moving) requestFrame();
        else lastFrameTime = null;
    }

    function trackMouse(event) {
        if (event.pointerType !== "mouse") return;
        cursor = { x: event.clientX, y: event.clientY };
        requestFrame();
    }

    function clearCursor() {
        if (!cursor) return;
        cursor = null;
        requestFrame();
    }

    hero.addEventListener("pointermove", trackMouse, { passive: true });
    hero.addEventListener("mouseleave", clearCursor);
    window.addEventListener("blur", clearCursor);
    window.addEventListener("scroll", followHeroPosition, { passive: true });
    window.addEventListener("resize", followHeroPosition);

    return () => {
        hero.removeEventListener("pointermove", trackMouse);
        hero.removeEventListener("mouseleave", clearCursor);
        window.removeEventListener("blur", clearCursor);
        window.removeEventListener("scroll", followHeroPosition);
        window.removeEventListener("resize", followHeroPosition);
        cancelAnimationFrame(frame);
        for (const { element } of points) element.style.removeProperty("translate");
    };
}

export default function Starfield() {
    const fieldRef = useRef(null);

    useEffect(() => {
        const field = fieldRef.current;
        const hero = field.parentElement;
        const preference = window.matchMedia(repulsionQuery);
        let inView = true;
        let stopRepulsion;

        function syncStarfield() {
            field.toggleAttribute("data-paused", !inView);
            if (inView && preference.matches) {
                stopRepulsion ??= enableRepulsion(field, hero);
            } else {
                stopRepulsion?.();
                stopRepulsion = undefined;
            }
        }

        let observer;
        if (typeof window.IntersectionObserver === "function") {
            inView = false;
            observer = new window.IntersectionObserver(([entry]) => {
                inView = entry.isIntersecting;
                syncStarfield();
            });
            observer.observe(hero);
        }

        syncStarfield();
        preference.addEventListener("change", syncStarfield);
        return () => {
            observer?.disconnect();
            preference.removeEventListener("change", syncStarfield);
            stopRepulsion?.();
        };
    }, []);

    return (
        <div ref={fieldRef} className="starfield" aria-hidden="true">
            {particles.map(({ id, symbol, desktopOnly, style }) => (
                <span
                    key={id}
                    className={symbol ? "starfield-particle" : "starfield-particle starfield-dot"}
                    data-desktop-only={desktopOnly ? "" : undefined}
                    style={style}
                >{symbol}</span>
            ))}
        </div>
    );
}
