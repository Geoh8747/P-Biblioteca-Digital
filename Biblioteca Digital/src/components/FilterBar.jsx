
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
    <section className="mx-auto max-w-7xl px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#172d27]">
            Explore por categoria
          </span>

          <p className="mt-2 text-sm text-stone-500">
            Encontre livros pelo seu estilo favorito.
          </p>
        </div>

        <span className="text-xs text-stone-400">
          {categorias.length - 1} categorias
        </span>
      </div>

      <div className="flex flex-wrap gap-4">
        {categorias.map((categoria) => {
          const selecionada =
            categoriaSelecionada === categoria.nome;

          return (
            <button
              key={categoria.nome}
              onClick={() =>
                setCategoriaSelecionada(categoria.nome)
              }
              className={`flex items-center gap-3 rounded-full border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                selecionada
                  ? "border-[#172d27] bg-[#172d27] text-white shadow-md"
                  : "border-[#ded7ca] bg-white text-[#53635b] hover:border-[#a47743] hover:text-[#a47743]"
              }`}
            >
              <span
                className={
                  selecionada
                    ? "text-[#d5ae70]"
                    : "text-[#a47743]"
                }
              >
                {categoria.icone}
              </span>

              {categoria.nome}
            </button>
          );
        })}
      </div>
    </section>
  );
}
