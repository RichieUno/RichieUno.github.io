import sosImage from "@/assets/projects/sos.webp";
import rwrImage from "@/assets/projects/rwr.webp";
import rwrHand from "@/assets/projects/rwr-hand.webp";
import rwrIndexClose from "@/assets/projects/rwr-index-close.webm";
import rwrIndexCloseMp4 from "@/assets/projects/rwr-index-close.mp4";
import rwrIndexClosePoster from "@/assets/projects/rwr-index-close-poster.webp";
import rwrPickNPlace from "@/assets/projects/rwr-picknplace.mp4";
import rwrPickNPlacePoster from "@/assets/projects/rwr-picknplace-poster.jpg";
import sosVideo from "@/assets/projects/sos-video.mp4";
import sosVideoPoster from "@/assets/projects/sos-video-poster.jpg";
import g1Follow from "@/assets/projects/g1-follow.mp4";
import g1FollowPoster from "@/assets/projects/g1-follow-poster.jpg";
import g1Overview from "@/assets/projects/g1-overview.mp4";
import g1OverviewPoster from "@/assets/projects/g1-overview-poster.jpg";
import type { PlaceId } from "@/data/places";

/*
 * All projects. Each project has its own page (/projects/<id>) made of one or more sections;
 * `entries` lists them for the CV timeline and the "all projects" overview — one entry can
 * point at a single section, so several entries may share a page (e.g. RWR and mimic).
 */

export type ProjectId =
    "fizzy" | "trumpf" | "sight-over-site" | "g1-locomotion" | "dexterous-manipulation" | "rivr" | "loco-manipulation";

export type Media = {
    kind: "image" | "video";
    src: string;
    alt: string;
    /** width / height, used to lay several media out side by side at equal height */
    aspect?: number;
    poster?: string;
    /** video without transparency, for browsers that can't show WebM alpha (Safari) */
    fallback?: string;
};
export type ProjectLink = { label: string; href: string };

export type ProjectSection = {
    /** Anchor for links straight to this section (/projects/<id>?s=<section id>). */
    id: string;
    title: string;
    /** Small line above the title, e.g. "Publication · ICRA 2026". */
    kicker?: string;
    description?: string;
    /** main figure on top of the section, shown side by side */
    figure?: Media[];
    /** further pictures below the text, side by side */
    media?: Media[];
    links?: ProjectLink[];
    /** Not written up yet: rendered as a quiet "coming soon" block. */
    placeholder?: boolean;
};

export type Project = { id: ProjectId; title: string; sections: ProjectSection[] };

export type ProjectEntry = {
    label: string;
    project: ProjectId;
    section?: string;
    place: PlaceId;
    years?: string;
    summary: string;
};

export type Highlight = {
    project: ProjectId;
    section?: string;
    kicker: string;
    title: string;
    text: string;
    media: Media[];
};

// Real World Robotics: the hand closing its index finger (background removed) and a pick-and-place run
const RWR_FIGURE: Media[] = [
    {
        kind: "video",
        src: rwrIndexClose,
        fallback: rwrIndexCloseMp4,
        poster: rwrIndexClosePoster,
        aspect: 400 / 840,
        alt: "The 16-DOF robot hand closing its index finger",
    },
    {
        kind: "video",
        src: rwrPickNPlace,
        poster: rwrPickNPlacePoster,
        aspect: 720 / 592,
        alt: "The hand, mounted on a robot arm, picking up and placing a cube",
    },
];

// Sight over Site: our inspection policy deployed on Spot (hardware runs only)
const SOS_VIDEO: Media = {
    kind: "video",
    src: sosVideo,
    poster: sosVideoPoster,
    aspect: 852 / 480,
    alt: "Our inspection policy deployed on Boston Dynamics Spot",
};

// G1 locomotion: following one robot over stairs, and an overview of 100 robots training in parallel
const G1_FOLLOW: Media = {
    kind: "video",
    src: g1Follow,
    poster: g1FollowPoster,
    aspect: 16 / 9,
    alt: "Simulated Unitree G1 humanoids walking over stairs, the camera following one robot",
};
const G1_OVERVIEW: Media = {
    kind: "video",
    src: g1Overview,
    poster: g1OverviewPoster,
    aspect: 16 / 9,
    alt: "Overview of 100 simulated G1 humanoids walking across terrain with stairs and pyramids",
};

const soon = (id: string, title: string): ProjectSection => ({ id, title, placeholder: true });

export const projects: Project[] = [
    { id: "fizzy", title: "Fizzy, the ball robot", sections: [soon("fizzy", "Fizzy, the ball robot (RWTH IRT)")] },
    {
        id: "trumpf",
        title: "Mechanical Engineering Internship",
        sections: [soon("trumpf", "Mechanical Engineering Internship at TRUMPF")],
    },
    {
        id: "sight-over-site",
        title: "Sight over Site",
        sections: [
            {
                id: "paper",
                kicker: "Publication · ICRA 2026",
                title: "Sight Over Site: Perception-Aware Reinforcement Learning for Efficient Robotic Inspection",
                description:
                    "Perception-aware reinforcement learning for efficient robotic inspection: instead of driving to a goal point, the robot learns to get the target into sight — trained in simulation and deployed on Spot.",
                figure: [
                    {
                        kind: "image",
                        src: sosImage,
                        aspect: 1200 / 806,
                        alt: "Sight over Site: perception-aware inspection",
                    },
                ],
                media: [SOS_VIDEO],
                links: [
                    { label: "Project page", href: "https://sight-over-site.github.io/" },
                    { label: "Code", href: "https://github.com/jvw01/sight-over-site" },
                    { label: "Paper (arXiv)", href: "https://arxiv.org/pdf/2509.17877" },
                ],
            },
        ],
    },
    {
        id: "g1-locomotion",
        title: "G1 locomotion",
        sections: [
            {
                id: "g1",
                kicker: "Locomotion · ETH Zurich",
                title: "Humanoid locomotion with the Unitree G1",
                description:
                    "Learning humanoid locomotion for the Unitree G1 with reinforcement learning in simulation.",
                figure: [G1_FOLLOW],
                media: [G1_OVERVIEW],
            },
        ],
    },
    {
        id: "dexterous-manipulation",
        title: "Dexterous manipulation",
        sections: [
            {
                id: "rwr",
                kicker: "Project class · ETH Zurich",
                title: "Real World Robotics – a hands-on project class",
                description:
                    "One diverse team, one semester. Goal: build an anthropomorphic, dexterous robotic hand from scratch, teleoperate it and teach it how to sort cubes. The result: a 16-DOF robot hand with a wrist joint, tactile sensing, many sorted cubes and a lot of fun!",
                figure: RWR_FIGURE,
                media: [
                    {
                        kind: "image",
                        src: rwrImage,
                        aspect: 1072 / 658,
                        alt: "The hand on a Franka arm, sorting cubes into trays",
                    },
                    {
                        kind: "image",
                        src: rwrHand,
                        aspect: 768 / 1344,
                        alt: "The 16-DOF robot hand with its actuator box",
                    },
                ],
            },
            soon("mimic", "Mechanical Engineering Working Student at mimic robotics"),
        ],
    },
    { id: "rivr", title: "RIVR", sections: [soon("rivr", "Legged-wheeled delivery with RIVR")] },
    {
        id: "loco-manipulation",
        title: "Master thesis: Loco-manipulation",
        sections: [soon("thesis", "Master thesis: Loco-manipulation (Stanford Autonomous Systems Lab)")],
    },
];

// Chronological. Drives the CV timeline and the "all projects" list.
export const entries: ProjectEntry[] = [
    {
        label: "Fizzy",
        project: "fizzy",
        place: "aachen",
        summary: "A ball robot from RWTH Aachen's Institute of Automatic Control.",
    },
    {
        label: "Mechanical Engineering Internship",
        project: "trumpf",
        place: "stuttgart",
        years: "2023 – 2024",
        summary: "Mechanical engineering internship at TRUMPF.",
    },
    {
        label: "Sight over Site",
        project: "sight-over-site",
        place: "zurich",
        years: "2025",
        summary: "Perception-aware reinforcement learning for efficient robotic inspection with Spot.",
    },
    {
        label: "G1 locomotion",
        project: "g1-locomotion",
        place: "zurich",
        summary: "Humanoid locomotion with the Unitree G1.",
    },
    {
        label: "Real World Robotics",
        project: "dexterous-manipulation",
        section: "rwr",
        place: "zurich",
        summary: "A 16-DOF dexterous robot hand built from scratch, teleoperated and taught to sort cubes.",
    },
    {
        label: "mimic robotics",
        project: "dexterous-manipulation",
        section: "mimic",
        place: "zurich",
        years: "2025 – present",
        summary: "Mechanical engineering working student at mimic robotics.",
    },
    { label: "Amazon RIVR", project: "rivr", place: "zurich", summary: "Legged-wheeled delivery robots." },
    {
        label: "Master thesis: Loco-manipulation",
        project: "loco-manipulation",
        place: "sf",
        summary: "Loco-manipulation at Stanford's Autonomous Systems Lab.",
    },
];

// The three full-width highlights on top of the projects page.
export const highlights: Highlight[] = [
    {
        project: "sight-over-site",
        kicker: "Publication · ICRA 2026",
        title: "Sight over Site",
        text: "Perception-aware reinforcement learning for efficient robotic inspection: instead of driving to a goal point, the robot learns to get the target into sight — trained in simulation and deployed on Spot.",
        media: [SOS_VIDEO],
    },
    {
        project: "g1-locomotion",
        kicker: "Locomotion · ETH Zurich",
        title: "G1 locomotion",
        text: "Learning humanoid locomotion for the Unitree G1 with reinforcement learning in simulation.",
        media: [G1_FOLLOW],
    },
    {
        project: "dexterous-manipulation",
        section: "rwr",
        kicker: "Project class · ETH Zurich",
        title: "Real World Robotics",
        text: "One diverse team, one semester: an anthropomorphic, 16-DOF robotic hand with a wrist joint and tactile sensing, built from scratch, teleoperated and taught to sort cubes.",
        media: RWR_FIGURE,
    },
];

export const projectHref = (project: ProjectId, section?: string) =>
    `/projects/${project}${section ? `?s=${section}` : ""}`;
