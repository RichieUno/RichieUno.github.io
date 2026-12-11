import type { Media } from "@/data/projects";

// One image or (muted, looping) video. Videos only autoplay when the visitor allows motion.
export default function MediaView({ m, className }: { m: Media; className?: string }) {
    if (m.kind === "video") {
        const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        return (
            <video
                className={className}
                src={m.src}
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
