export type Coordinates = [number, number];

export type RiskLevel =
    | "low"
    | "medium"
    | "high";

export interface RouteInfo {
    id: string;
    name: string;
    distanceKm: number;
    estimatedTimeMin: number;
    risk: RiskLevel;
}