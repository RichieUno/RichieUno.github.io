// The stations along the river, left to right.
// Set `to` (a route like "/projects/zurich") later to make a place clickable.
export type PlaceId = "zurich" | "stuttgart" | "cologne" | "aachen" | "korea" | "sf";

export type Place = {
    id: PlaceId;
    label: string;
    to?: string;
};

export const places: Place[] = [
    { id: "zurich", label: "Zürich" },
    { id: "stuttgart", label: "Stuttgart" },
    { id: "cologne", label: "Cologne · Leverkusen" },
    { id: "aachen", label: "Aachen" },
    { id: "korea", label: "Daejeon · KAIST" },
    { id: "sf", label: "San Francisco · Stanford" },
];
