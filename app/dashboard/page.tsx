import Image from "next/image";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import SignOutButton from "@/components/SignOutButton";

export default async function DashboardPage() {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
        redirect("/");
    }

    const user = session.user;

    return (
        <div className="page">
            <header className="topbar">
                <div className="logo">
                    <Image src="/logo.png" alt="logo" width={28} height={28}/>
                    <span>Inventory</span>
                </div>

                <div className="user-menu">
                    {user.image && (
                        <Image src={user.image} alt="" width={28} height={28} className="avatar"/>
                    )}
                    <span>{user.name}</span>
                    <SignOutButton/>
                </div>
            </header>

            <main className="home">
                <h1>Hey {user.name.split(" ")[0]}</h1>
                <p className="subtitle">
                    You are signed in as {user.email}. Stuff will show up here soon.
                </p>
            </main>
        </div>
    );
}