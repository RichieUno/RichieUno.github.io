import { useSyncExternalStore } from "react";

/*
 * One shared animation clock for all robots: a single requestAnimationFrame loop that runs
 * only while something is subscribed. Returns seconds since the page loaded.
 * With prefers-reduced-motion the clock stays frozen, so robots render as a still pose.
 */

const listeners = new Set<() => void>();
let now = 0;
let raf = 0;
const start = typeof performance !== "undefined" ? performance.now() : 0;
const reduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function loop(t: number) {
    now = (t - start) / 1000;
    listeners.forEach((l) => l());
    raf = requestAnimationFrame(loop);
}

function subscribe(l: () => void) {
    listeners.add(l);
    if (!reduced && listeners.size === 1) raf = requestAnimationFrame(loop);
    return () => {
        listeners.delete(l);
        if (listeners.size === 0) cancelAnimationFrame(raf);
    };
}

export function useTime(): number {
    return useSyncExternalStore(
        subscribe,
        () => now,
        () => 0,
    );
}

/** Back-and-forth patrol: position in [x0, x1] and heading (+1 right, -1 left) at time t. */
export function patrol(t: number, x0: number, x1: number, speed: number, phase = 0) {
    const span = x1 - x0;
    const d = (t * speed + phase * span) % (2 * span);
    return d < span ? { x: x0 + d, dir: 1 as const } : { x: x1 - (d - span), dir: -1 as const };
}
