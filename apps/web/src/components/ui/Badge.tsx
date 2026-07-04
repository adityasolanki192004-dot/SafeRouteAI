interface BadgeProps {
    color?: "green" | "yellow" | "red";

    children: React.ReactNode;
}

export default function Badge({
    color = "green",
    children,
}: BadgeProps) {

    const colors = {
        green:
            "bg-green-100 text-green-700",

        yellow:
            "bg-yellow-100 text-yellow-700",

        red:
            "bg-red-100 text-red-700",
    };

    return (
        <span
            className={`
                rounded-full
                px-3
                py-1
                text-sm
                font-medium
                ${colors[color]}
            `}
        >
            {children}
        </span>
    );
}