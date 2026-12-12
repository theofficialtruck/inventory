"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { LayoutGrid, Link as LinkIcon, KeyRound, BookOpen, Plus } from "lucide-react";

export default function Sidebar() {
    const searchParams = useSearchParams();
    const type = searchParams.get("type") || "all";

    return (
        <nav className="sidebar">
            <Link href="/dashboard" className={ type==="all" ? "active" : "" }>
                <LayoutGrid size={18}/>
                Everything
            </Link>
            <Link href="/dashboard?type=link" className={ type==="link" ? "active" : "" }>
                <LinkIcon size={18}/>
                Links
            </Link>
            <Link href="/dashboard?type=apikey" className={ type==="apikey" ? "active" : "" }>
                <KeyRound size={18}/>
                API keys
            </Link>
            <Link href="/dashboard?type=guide" className={ type==="guide" ? "active" : "" }>
                <BookOpen size={18}/>
                Guides
            </Link>

            <div className="sidebar-title">Collections</div>
            <p className="sidebar-empty">No collections yet</p>
            <button className="sidebar-add" disabled>
                <Plus size={16}/>
                New collection
            </button>
        </nav>
    );
}