import { notFound } from "next/navigation";
import { db } from "@/db";
import { collections } from "@/db/schema";
import { addTestCollection } from "./actions";

export const dynamic = "force-dynamic";

export default async function DBTestPage() {
    if (process.env.NODE_ENV === "production") notFound();

    const rows = await db.select().from(collections);

    return (
        <main className="home">
            <h1>DB test</h1>
            <p className="subtitle">The database works!</p>

            <form action={addTestCollection} className="test-form">
                <input name="name" placeholder="Collection name" required/>
                <button className="btn" type="submit">
                    Add
                </button>
            </form>

            {rows.length === 0 && <p className="muted">Nothing saved yet</p>}

            <ul className="features">
                {rows.map((row) => (
                    <li key={row.id}>
                        <span>
                            #{row.id} {row.name}
                        </span>
                        <span className="muted">
                            {row.userId}
                        </span>
                    </li>
                ))}
            </ul>
        </main>
    );
}