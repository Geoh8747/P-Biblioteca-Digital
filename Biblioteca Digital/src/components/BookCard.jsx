
export default function BookCard({
  livro,
  favorito,
  alternarFavorito,
  abrirLivro,
}) {
  return (
    <article className="group animate-[fadeInUp_0.6s_ease-out_both]">
      <div
        onClick={() => abrirLivro(livro)}
        className="relative flex h-[410px] cursor-pointer items-center justify-center overflow-hidden p-7 shadow-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl"
        style={{ backgroundColor: livro.cor }}
      >
        <div className="absolute inset-0 bg-black/5 transition group-hover:bg-black/15" />

        <span className="absolute left-5 top-5 z-10 text-[10px] font-bold uppercase tracking-[0.25em] text-white/70">
          Lumi Collection
        </span>

        {livro.capa ? (
          <img
            src={livro.capa}
            alt={`Capa do livro ${livro.titulo}`}
            className="relative z-0 h-full max-w-full object-contain shadow-2xl transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="relative z-0 flex h-full w-full flex-col justify-between border border-white/40 p-5 text-center text-white">
            <span className="text-xs uppercase tracking-[0.2em]">
              Edição especial
            </span>
            <h3 className="font-serif text-3xl leading-tight">
              {livro.titulo}
            </h3>
            <span className="text-xs tracking-widest">
              {livro.autor}
            </span>
          </div>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            alternarFavorito(livro.id);
          }}
          aria-label={
            favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"
          }
          className={`absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full text-2xl shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 ${
            favorito
              ? "bg-white text-red-500"
              : "bg-black/40 text-white hover:bg-white hover:text-red-500"
          }`}
        >
          {favorito ? "♥" : "♡"}
        </button>

        <div className="absolute bottom-0 left-0 right-0 translate-y-full bg-[#172d27]/95 py-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">
          Explorar esta obra →
        </div>
      </div>

      <div className="relative pt-5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a47743]">
            {livro.categoria}
          </span>

          <span className="text-xs text-stone-400">
            Nº {String(livro.id).padStart(2, "0")}
          </span>
        </div>

        <button
          onClick={() => abrirLivro(livro)}
          className="mt-3 block text-left font-serif text-2xl leading-tight text-[#172d27] transition-colors duration-300 hover:text-[#a47743]"
        >
          {livro.titulo}
        </button>

        <p className="mt-2 text-sm text-stone-500">
          {livro.autor}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#e5ded2] pt-4">
          <button
            onClick={() => abrirLivro(livro)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#172d27] transition-all duration-300 hover:gap-4 hover:text-[#a47743]"
          >
            Ver detalhes <span>→</span>
          </button>

          <button
            onClick={() => alternarFavorito(livro.id)}
            className="text-xs font-semibold text-stone-400 transition hover:text-red-500"
          >
            {favorito ? "♥ Salvo" : "♡ Salvar"}
          </button>
        </div>
      </div>
    </article>
  );
}
