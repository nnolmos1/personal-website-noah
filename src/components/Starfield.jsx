const particleGroups = [
    { symbols: [""], count: 43, mobileCount: 18 },
    { symbols: ["0", "+", ";", "×", "0", "1", "+", "×"], count: 22, mobileCount: 9 },
    { symbols: ["✦", "✧"], count: 7, mobileCount: 3 },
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

export default function Starfield() {
    return (
        <div className="starfield" aria-hidden="true">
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
