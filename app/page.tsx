import Image from "next/image";
import { Link, KeyRound, BookOpen } from "lucide-react";

export default function Home() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="logo">
          <Image src="/logo.png" alt="logo" width={28} height={28}/>
          <span>Inventory</span>
        </div>
      </header>

      <main className="home">
        <h1>All your dev stuff in one place.</h1>
        <p className="subtitle">
          Save the sound effect sites, API keys, and guides that you keep losing.
        </p>

        <button className="btn" disabled>Sign in with Google (soon)</button>

        <ul className="features">
          <li>
            <Link size={20}/>
            <span>Links to sites you use a lot</span>
          </li>
          <li>
            <KeyRound size={20}/>
            <span>API keys, hidden until you click show</span>
          </li>
          <li>
            <BookOpen size={20}/>
            <span>Guides and notes for later</span>
          </li>
        </ul>
      </main>
    </div>
  );
}