export default function Footer() {
  return (
    <footer id="contact" className="mt-16 border-t border-zinc-800">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} Phil Reeves • React + Vite
        </p>

        <div className="flex gap-3 text-sm">
          <a
            className="text-zinc-300 hover:text-white transition"
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-zinc-300 hover:text-white transition"
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="text-zinc-300 hover:text-white transition"
            href="mailto:phillipreeves1277@gmail.com"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}