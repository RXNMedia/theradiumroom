import Link from "next/link";

export default function Navbar() {
  return (
    <aside className="rr-sidebar">
      <div className="rr-logo-small">THE</div>
      <div className="rr-logo">
        RADIUM
        <br />
        ROOM
      </div>

      <nav className="rr-nav">
        <Link className="active" href="/">Home</Link>
        <Link href="/classes">Classes</Link>
        <Link href="/tutor">Tutor</Link>
        <Link href="/progress">Progress</Link>
      </nav>

      <div className="rr-quote">
        "Nothing in life is to be feared, it is only to be understood."
        <br />
        <span>- Marie Curie</span>
      </div>
    </aside>
  );
}