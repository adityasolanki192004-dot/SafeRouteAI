export default function MapLegend() {
    return (
        <div
            className="
                absolute
                bottom-5
                right-5
                rounded-xl
                bg-white
                p-4
                shadow-lg
                space-y-2
                text-sm
                z-10
            "
        >
            <div className="font-semibold">
                Legend
            </div>

            <div>🔵 User</div>

            <div>🟢 Destination</div>

            <div>🔴 High Risk</div>

            <div>🟡 Medium Risk</div>

            <div>🟦 Safe Route</div>
        </div>
    );
}