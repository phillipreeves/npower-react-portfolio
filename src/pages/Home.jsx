import { Link } from "react-router-dom";
import Typewriter from "../components/Typewriter.jsx";

export default function Home() {
  return (
    <div className="py-10">
      <section className="rounded-3xl border border-zinc-800 bg-zinc-900/30 p-8 sm:p-12">
        <p className="text-sm text-zinc-400">NPower React Portfolio</p>
       <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
         Hi, I’m Phil. I build{" "}
         <span className="text-zinc-100">
         <Typewriter
           words={[
           "React apps",
           "clean UI",
           "modern web projects",
           "cloud-ready solutions"
        ]}
      />
     </span>
       </h1>
        <p className="mt-4 max-w-2xl text-zinc-300">
          I build responsive React applications using modern tooling like Vite and
          component-based architecture. Currently expanding into cloud concepts with AWS.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition hover:opacity-90"
          >
            View Projects
          </Link>
          <a
            href="#contact"
            className="rounded-xl border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:bg-zinc-900"
          >
            Contact
          </a>
        </div>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
          <h2 className="text-xl font-semibold">About Me</h2>
          <p className="mt-3 text-zinc-300">
           I’m transitioning into software development through NPower’s App Development
           program. I enjoy building clean interfaces, solving logical problems, and
           turning ideas into structured, maintainable code.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
          <h2 className="text-xl font-semibold">Skills</h2>
          <ul className="mt-3 grid list-disc gap-2 pl-5 text-zinc-300 sm:grid-cols-2">
            <li>React + Vite</li>
            <li>React Router</li>
            <li>HTML/CSS</li>
            <li>TailwindCSS</li>
            <li>Git/GitHub</li>
            <li>APIs (basic)</li>
          </ul>
        </div>
      </section>
    </div>
  );
}