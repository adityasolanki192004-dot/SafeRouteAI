import { Bell, User } from "lucide-react";

export default function Topbar() {
    return (
        <header className="flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm">
            <h2 className="font-semibold text-lg">
                SafeRoute AI
            </h2>

            <div className="flex items-center gap-4">
                <Bell size={20} />
                <User size={20} />
            </div>
        </header>
    );
}