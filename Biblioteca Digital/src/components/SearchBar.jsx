export default function SearchBar({ pesquisa, setPesquisa }) {
  return (
    <div className="mx-auto max-w-7xl px-8 pb-6">
      <div className="group flex items-center gap-4 rounded-xl border border-[#e4dccf] bg-white px-6 py-5 shadow-sm transition-all duration-300 hover:border-[#b17c4c] hover:shadow-md focus-within:border-[#a47743] focus-within:shadow-lg">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#a47743]"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="text"
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          placeholder="Qual história você procura?"
          className="w-full bg-transparent text-sm text-[#172d27] outline-none placeholder:text-stone-400"
        />

        {pesquisa && (
          <button
            onClick={() => setPesquisa("")}
            className="shrink-0 rounded-full px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#a47743] transition hover:bg-[#f5f0e6] hover:text-[#172d27]"
          >
            Limpar ×
          </button>
        )}

        <span className="hidden border-l border-[#e8e1d5] pl-5 text-xs uppercase tracking-widest text-stone-400 md:block">
          Buscar
        </span>
      </div>
    </div>
  );
}