import maplibregl, { type Map } from "maplibre-gl";

import {
    mockRoute,
    mockRiskPoints,
    mockUserLocation,
    mockDestination,
} from "../data/mockData";

export function initializeLayers(map: Map) {

    // Route Source
    map.addSource("route", {
        type: "geojson",
        data: {
            type: "Feature",
            geometry: {
                type: "LineString",
                coordinates: mockRoute,
            },
            properties: {},
        },
    });

    // Route Layer
    map.addLayer({
        id: "route-layer",
        type: "line",
        source: "route",
        paint: {
            "line-color": "#2563eb",
            "line-width": 6,
        },
    });

    // Risk Markers
    mockRiskPoints.forEach((point) => {
        const color =
            point.risk === "high"
                ? "#ef4444"
                : "#f59e0b";

        new maplibregl.Marker({ color })
            .setLngLat(point.coordinates as [number, number])
            .addTo(map);
    });

    // 👤 User Marker
    new maplibregl.Marker({
        color: "#2563eb",
    })
        .setLngLat(mockUserLocation)
        .addTo(map);

    // 📍 Destination Marker
    new maplibregl.Marker({
        color: "#22c55e",
    })
        .setLngLat(mockDestination)
        .addTo(map);

    // Placeholder Heatmap Source
    map.addSource("heatmap-source", {
        type: "geojson",
        data: {
            type: "FeatureCollection",
            features: [],
        },
    });
}