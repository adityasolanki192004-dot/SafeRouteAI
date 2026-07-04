import MapView from "../features/map/components/MapView";

export default function MapPage() {
    return (
        <div className="h-full min-h-0 p-4">
            <div className="h-full min-h-0 rounded-xl bg-white shadow">
                <MapView />
            </div>
        </div>
    );
}