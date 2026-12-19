import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["Journey", "/journey"],
  ["Tribute", "/tribute"],
  ["Map", "/map"],
  ["Stories", "/stories"],
  ["Archive", "/archive"],
  ["Quiz", "/quiz"]
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="group">
          <div className="font-display text-2xl font-bold tracking-wide">FREEDOMVERSE</div>
          <div className="text-[10px] uppercase tracking-[0.28em] text-white/45">1857 — 1947</div>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `text-sm transition ${isActive ? "text-saffron" : "text-white/65 hover:text-white"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          className="rounded-full border border-white/10 p-2 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-5 py-4 lg:hidden">
          <div className="grid gap-3">
            {links.map(([label, path]) => (
              <Link
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-white/70 hover:bg-white/5 hover:text-white"
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}