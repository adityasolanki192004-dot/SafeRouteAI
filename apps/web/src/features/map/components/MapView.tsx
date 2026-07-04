import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import { initializeLayers } from "../layers/LayerManager";

export default function MapView() {
    const mapContainer = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<maplibregl.Map | null>(null);

    useEffect(() => {

        if (!mapContainer.current) {
            console.log("Container is null");
            return;
        }

        try {
            const map = new maplibregl.Map({
                container: mapContainer.current,
                style: "https://tiles.openfreemap.org/styles/liberty",
                center: [77.209, 28.6139],
                zoom: 13,
            });

            map.addControl(
                new maplibregl.NavigationControl(),
                "top-right"
            );

            map.addControl(
                new maplibregl.FullscreenControl(),
                "top-right"
            );

            map.on("load", () => {
                console.log("✅ Map loaded");

                initializeLayers(map);
            });

            map.on("error", (e) => {
                console.error("Map event error:", e);
            });

            mapRef.current = map;

            return () => {
                map.remove();
            };
        } catch (err) {
            console.error("Constructor failed:", err);
        }
    }, []);

    return (
        <div
            ref={mapContainer}
            style={{
                width: "100%",
                height: "600px",
                border: "2px solid red",
            }}
        />
    );
}