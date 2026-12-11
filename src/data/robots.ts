import type { ProjectId } from "@/data/projects";

// The robots roaming the landscape; clicking one opens its project (optionally a section of it).
export type RobotId = "g1" | "spot" | "rivr" | "mimic" | "fizzy" | "a2yam";

export type Robot = { id: RobotId; label: string; project: ProjectId; section?: string };

export const robots: Robot[] = [
    { id: "mimic", label: "Bimanual dexterous manipulation", project: "dexterous-manipulation" },
    { id: "g1", label: "Unitree G1", project: "g1-locomotion" },
    { id: "spot", label: "Boston Dynamics Spot", project: "sight-over-site" },
    { id: "rivr", label: "RIVR", project: "rivr" },
    { id: "fizzy", label: "Fizzy", project: "fizzy" },
    { id: "a2yam", label: "Unitree A2 + YAM", project: "loco-manipulation" },
];
