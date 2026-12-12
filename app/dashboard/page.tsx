import { Plus } from "lucide-react";

const titles: Record<string, string> = {
    all: "Everything",
    link: "Links",
    apikey: "API keys",
    guide: "Guides",
};

export default async function DashboardPage({ searchParams }: PageProps<"/dashboard">) {
    const params = await searchParams;
    const type = typeof params.type === "string" ? params.type : "all";
    const title = titles[type] || "Everything";

    return (
        <div>
            <div className="page-header">
                <h1>{title}</h1>
                <button className="btn" disabled>
                    <Plus size={16}/>
                    Add
                </button>
            </div>

            <div className="empty-state">
                <p>Nothing here yet</p>
                <p className="muted">Stuff that you save will soon show up here</p>
            </div>
        </div>
    );
}