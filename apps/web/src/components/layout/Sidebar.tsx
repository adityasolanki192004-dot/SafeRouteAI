import { NavLink } from "react-router-dom";
import { Home, Map, LayoutDashboard } from "lucide-react";

const links = [
    {
        to: "/",
        label: "Home",
        icon: Home,
    },
    {
        to: "/map",
        label: "Map",
        icon: Map,
    },
    {
        to: "/dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
    },
];

export default function Sidebar() {
    return (
        <aside className="w-64 bg-slate-900 text-white flex flex-col">
            <div className="p-6 border-b border-slate-700">
                <h1 className="font-bold text-xl">
                    SafeRoute AI
                </h1>
            </div>

            <nav className="flex flex-col gap-2 p-4">
                {links.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                                isActive
                                    ? "bg-blue-600"
                                    : "hover:bg-slate-800"
                            }`
                        }
                    >
                        <Icon size={18} />
                        {label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}