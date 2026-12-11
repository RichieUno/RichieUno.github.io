import { useParams } from "react-router";
import Landscape from "@/components/Landscape";
import type { PlaceId } from "@/data/places";

// Development helper: /#/debug/<place> shows one region of the landscape zoomed in.
export default function Debug() {
    const { id } = useParams();
    return (
        <main className="sky debug">
            <Landscape focus={id as PlaceId} />
        </main>
    );
}
