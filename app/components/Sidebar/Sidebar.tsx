import React from "react";
import { AccountToggle } from "./AccountToggle";

const primaryLinks = [
    { label: "Dashboard", description: "Overview and reporting", active: true },
    { label: "Users", description: "Manage access and roles" },
    { label: "Tickets", description: "Track support requests" },
    { label: "Analytics", description: "Review performance trends" }
];

const secondaryLinks = [
    { label: "Settings", description: "Workspace preferences" },
    { label: "Help", description: "Docs and contact support" }
];

const MainSidebar = () => {
    return (
        <aside className="rounded-[2rem] bg-white p-5 shadow-lg shadow-stone-200/80">
            <AccountToggle />
            <nav
                className="grid gap-6"
                aria-label="Sidebar">
                <div className="grid gap-2">
                    <ul>
                        {primaryLinks.map((link) => (
                            <li key={link.label}>
                                <span>{link.label}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="grid gap-2 border-t border-stone-200 pt-6">
                    <ul>
                        {secondaryLinks.map((link) => (
                            <li>{link.label}</li>
                        ))}
                    </ul>
                </div>
            </nav>
        </aside>
    );
};

export const Sidebar = () => {
    return (
        <div>
            <div className="overflow-y-scroll sticky top-4 h-[calc(100vh-32px-48px)]">
                <MainSidebar />
            </div>
        </div>
    );
};
