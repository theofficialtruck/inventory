"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function SignOutButton() {
    const router = useRouter();

    async function signOut() {
        await authClient.signOut();
        router.push("/");
        router.refresh();
    }

    return (
        <button className="btn-plain" onClick={signOut}>
            Sign Out
        </button>
    );
}