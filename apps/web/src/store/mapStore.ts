import { create } from "zustand";

import type {
    Coordinates,
    RouteInfo,
} from "../types/map";

interface MapState {
    mapCenter: Coordinates;

    zoom: number;

    userLocation: Coordinates | null;

    destination: Coordinates | null;

    selectedRoute: RouteInfo | null;

    riskScore: number;

    setMapCenter: (
        center: Coordinates
    ) => void;

    setZoom: (
        zoom: number
    ) => void;

    setUserLocation: (
        coords: Coordinates
    ) => void;

    setDestination: (
        coords: Coordinates | null
    ) => void;

    setSelectedRoute: (
        route: RouteInfo | null
    ) => void;

    setRiskScore: (
        score: number
    ) => void;
}

export const useMapStore =
    create<MapState>((set) => ({
        mapCenter: [77.2090, 28.6139],

        zoom: 13,

        userLocation: [77.2090, 28.6139],

        destination: null,

        selectedRoute: null,

        riskScore: 0,

        setMapCenter: (center) =>
            set({
                mapCenter: center,
            }),

        setZoom: (zoom) =>
            set({
                zoom,
            }),

        setUserLocation: (coords) =>
            set({
                userLocation: coords,
            }),

        setDestination: (coords) =>
            set({
                destination: coords,
            }),

        setSelectedRoute: (route) =>
            set({
                selectedRoute: route,
            }),

        setRiskScore: (score) =>
            set({
                riskScore: score,
            }),
    }));