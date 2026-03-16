export default function ProjectFilters({ options, active, setActive }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => setActive(opt)}
          className={[
            "rounded-full px-4 py-2 text-sm transition",
            active === opt
              ? "bg-white text-zinc-900"
              : "bg-zinc-900 text-zinc-200 hover:bg-zinc-800",
          ].join(" ")}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}