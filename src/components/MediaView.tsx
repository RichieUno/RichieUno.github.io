import type { Media } from "@/data/projects";

const reducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Safari does not render the alpha channel of VP9 WebM videos: give it the flattened fallback instead.
const isSafari = () =>
    typeof navigator !== "undefined" && /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);

// One image or (muted, looping) video. Videos only autoplay when the visitor allows motion.
export default function MediaView({ m, className }: { m: Media; className?: string }) {
    if (m.kind === "video") {
        const still = reducedMotion();
        const src = m.fallback && isSafari() ? m.fallback : m.src;
        return (
            <video
                className={className}
                src={src}
                poster={m.poster}
                aria-label={m.alt}
                muted
                loop
                playsInline
                autoPlay={!still}
                controls={still}
            />
        );
    }
    return <img className={className} src={m.src} alt={m.alt} loading="lazy" />;
}

/** Several media side by side at the same height (each takes width in proportion to its aspect ratio). */
export function MediaRow({ media, className }: { media: Media[]; className?: string }) {
    return (
        <div className={`media-row${className ? ` ${className}` : ""}`}>
            {media.map((m) => (
                <div key={m.src} className="media-row-item" style={{ flex: `${m.aspect ?? 16 / 9} 1 0` }}>
                    <MediaView m={m} />
                </div>
            ))}
        </div>
    );
}
