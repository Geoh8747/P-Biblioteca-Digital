const categorias = [
  { nome: "Todos", icone: "✦" },
  { nome: "Fantasia", icone: "✧" },
  { nome: "Clássico", icone: "❖" },
  { nome: "Ficção", icone: "◈" },
  { nome: "Romance", icone: "♡" },
];

export default function FilterBar({
  categoriaSelecionada,
  setCategoriaSelecionada,
}) {
  return (
    <div className="mx-auto max-w-7xl px-8 py-8">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#172d27]">
          Explore por categoria
        </span>

        <span className="text-xs text-stone-400">
          {categorias.length - 1} categorias
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        {categorias.map((categoria) => {
          const selecionada =
            categoriaSelecionada === categoria.nome;

          return (
            <button
              key={categoria.nome}
              onClick={() =>
                setCategoriaSelecionada(categoria.nome)
              }
              className={`group flex items-center gap-3 rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                selecionada
                  ? "border-[#172d27] bg-[#172d27] text-white shadow-md"
                  : "border-[#ded7ca] bg-white text-[#53635b] hover:border-[#a47743] hover:text-[#a47743]"
              }`}
            >
              <span
                className={`transition-transform duration-300 group-hover:rotate-12 ${
                  selecionada
                    ? "text-[#d5ae70]"
                    : "text-[#a47743]"
                }`}
              >
                {categoria.icone}
              </span>

              {categoria.nome}
            </button>
          );
        })}
      </div>
    </div>
  );
}