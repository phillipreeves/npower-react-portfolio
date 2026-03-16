import { NavLink } from "react-router-dom";

const base =
  "px-3 py-2 rounded-lg text-sm transition hover:bg-zinc-800 hover:text-white";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <NavLink to="/" className="font-semibold tracking-tight">
          Phil Reeves
        </NavLink>

        <nav className="flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${base} ${isActive ? "bg-zinc-800 text-white" : "text-zinc-300"}`
            }
            end
          >
            Home
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `${base} ${isActive ? "bg-zinc-800 text-white" : "text-zinc-300"}`
            }
          >
            Projects
          </NavLink>

          <a href="#contact" className={`${base} text-zinc-300`}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}