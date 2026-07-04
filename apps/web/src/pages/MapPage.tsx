import MapView from "../features/map/components/MapView";
import MapLegend from "../features/map/components/MapLegend";

export default function MapPage() {
    return (
        <div className="relative h-full p-4">
            <div className="h-full rounded-xl bg-white shadow">

                <MapView />

                <MapLegend />

            </div>
        </div>
    );
}