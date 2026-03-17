export const Dashboard = () => {
    const stats = [
        { label: "Active Users", value: "2,431", change: "+8.2%" },
        { label: "Open Tickets", value: "18", change: "-3 today" },
        { label: "Monthly Revenue", value: "$48.2K", change: "+12.4%" }
    ];

    const activity = [
        "New staff account approved",
        "Inventory sync completed",
        "Quarterly report exported",
        "Two-factor auth enforced"
    ];

    return (
        <section className="grid gap-4">
            <header className="grid gap-2 rounded-[2rem] bg-white p-6 shadow-lg shadow-stone-200/80">
                <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Homepage</p>
                <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <h2 className="text-3xl font-semibold text-stone-950">Admin Dashboard</h2>
                        <p className="text-sm text-stone-500">A grid-based overview for your daily admin workflow.</p>
                    </div>
                    <button
                        type="button"
                        className="rounded-2xl bg-stone-950 px-5 py-3 text-sm font-medium text-stone-50 transition hover:bg-stone-800"
                    >
                        Create Report
                    </button>
                </div>
            </header>

            <div className="grid gap-4 md:grid-cols-3">
                {stats.map((stat) => (
                    <article key={stat.label} className="grid gap-3 rounded-[2rem] bg-white p-5 shadow-lg shadow-stone-200/80">
                        <p className="text-sm text-stone-500">{stat.label}</p>
                        <div className="flex items-end justify-between gap-3">
                            <p className="text-3xl font-semibold text-stone-950">{stat.value}</p>
                            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                                {stat.change}
                            </span>
                        </div>
                    </article>
                ))}
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <article className="grid gap-4 rounded-[2rem] bg-white p-6 shadow-lg shadow-stone-200/80">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">System Health</p>
                            <h3 className="mt-2 text-xl font-semibold text-stone-950">Core services are stable</h3>
                        </div>
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                            Healthy
                        </span>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-2xl bg-stone-100 p-4">
                            <p className="text-sm text-stone-500">API Uptime</p>
                            <p className="mt-3 text-4xl font-semibold text-stone-950">99.98%</p>
                        </div>
                        <div className="rounded-2xl bg-stone-100 p-4">
                            <p className="text-sm text-stone-500">Pending Reviews</p>
                            <p className="mt-3 text-4xl font-semibold text-stone-950">07</p>
                        </div>
                    </div>
                </article>

                <article className="grid gap-4 rounded-[2rem] bg-white p-6 shadow-lg shadow-stone-200/80">
                    <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Recent Activity</p>
                        <h3 className="mt-2 text-xl font-semibold text-stone-950">Admin updates</h3>
                    </div>
                    <div className="grid gap-3">
                        {activity.map((item) => (
                            <div key={item} className="rounded-2xl bg-stone-100 px-4 py-3 text-sm text-stone-700">
                                {item}
                            </div>
                        ))}
                    </div>
                </article>
            </div>
        </section>
    );
};
