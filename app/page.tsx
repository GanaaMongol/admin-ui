import { Dashboard } from "./components/Dashboard/Dashboard";
import { Sidebar } from "./components/Sidebar/Sidebar";

export default function Home() {
    return (
        <main className="min-h-screen bg-stone-100 p-4">
            <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
                <Sidebar />
                <Dashboard />
            </div>
        </main>
    );
}
