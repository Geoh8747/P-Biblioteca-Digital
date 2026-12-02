
export default function SearchBar({ pesquisa, setPesquisa }) {
  return (
    <section className="mx-auto max-w-7xl px-8 pb-8 pt-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47743]">
            Encontre sua próxima leitura
          </span>

          <h3 className="mt-3 font-serif text-3xl text-[#172d27] md:text-4xl">
            O que você deseja ler?
          </h3>
        </div>

        {pesquisa && (
          <button
            onClick={() => setPesquisa("")}
            className="text-xs font-bold uppercase tracking-widest text-[#a47743] hover:text-[#172d27]"
          >
            Limpar ×
          </button>
        )}
      </div>

      <div className="group flex min-h-[66px] items-center gap-5 rounded-lg border border-[#e4dccf] bg-white px-6 shadow-sm transition-all duration-300 hover:border-[#b17c4c] hover:shadow-md focus-within:border-[#a47743] focus-within:shadow-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-[#a47743]"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="text"
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          placeholder="Pesquise por título ou nome do autor..."
          className="w-full bg-transparent py-3 text-sm text-[#172d27] outline-none placeholder:text-stone-400"
        />

        <span className="hidden border-l border-[#e8e1d5] pl-5 text-[10px] font-bold uppercase tracking-widest text-stone-400 md:block">
          Buscar
        </span>
      </div>

      {pesquisa && (
        <p className="mt-4 text-sm text-stone-500">
          Pesquisando por: <strong>{pesquisa}</strong>
        </p>
      )}
    </section>
  );
}
