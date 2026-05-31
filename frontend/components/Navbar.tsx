import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex gap-6 text-white">
        <Link href="/" className="font-bold">
          Physics Math Tutor
        </Link>

        <Link href="/classes">Classes</Link>
        <Link href="/tutor">Tutor</Link>
        <Link href="/progress">Progress</Link>
      </div>
    </nav>
  );
}
