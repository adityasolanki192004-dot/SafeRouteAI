import type { Coordinates, RouteInfo } from "../../../types/map";

export const mockUserLocation: Coordinates = [
    77.2090,
    28.6139,
];

export const mockDestination: Coordinates = [
    77.2365,
    28.6308,
];

export const mockRoute: Coordinates[] = [
    [77.2090, 28.6139],
    [77.2145, 28.6170],
    [77.2205, 28.6215],
    [77.2280, 28.6268],
    [77.2365, 28.6308],
];

export const mockSelectedRoute: RouteInfo = {
    id: "route-1",
    name: "Safest Route",
    distanceKm: 4.8,
    estimatedTimeMin: 15,
    risk: "low",
};

export const mockRiskPoints = [
    {
        id: 1,
        coordinates: [77.2175, 28.6185],
        risk: "high",
    },
    {
        id: 2,
        coordinates: [77.2255, 28.6245],
        risk: "medium",
    },
];