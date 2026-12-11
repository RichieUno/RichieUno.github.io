// A sparse, deterministic star field for the upper sky.
function rng(seed: number) {
    return () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    };
}

const rand = rng(42);
const STARS = Array.from({ length: 90 }, (_, i) => {
    const y = Math.pow(rand(), 1.6) * 62; // denser near the top
    return {
        x: rand() * 100,
        y,
        r: rand() < 0.12 ? 1.1 : 0.6,
        o: 0.25 + rand() * 0.6 * (1 - y / 70),
        twinkle: i % 7 === 0,
        delay: rand() * 6,
    };
});

export default function Stars() {
    return (
        <svg className="stars" aria-hidden="true">
            {STARS.map((s, i) => (
                <circle
                    key={i}
                    cx={`${s.x}%`}
                    cy={`${s.y}%`}
                    r={s.r}
                    opacity={s.o}
                    className={s.twinkle ? "twinkle" : undefined}
                    style={s.twinkle ? { animationDelay: `${s.delay}s` } : undefined}
                />
            ))}
        </svg>
    );
}
