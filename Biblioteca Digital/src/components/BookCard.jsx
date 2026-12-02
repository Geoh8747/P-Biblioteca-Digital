export default function BookCard({
  livro,
  favorito,
  alternarFavorito,
  abrirLivro,
}) {
  return (
    <article className="group relative animate-[fadeInUp_0.6s_ease-out_both]">
      {/* Capa do livro */}
      <div
        onClick={() => abrirLivro(livro)}
        className="relative flex h-80 cursor-pointer items-center justify-center overflow-hidden p-8 shadow-md transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl"
        style={{ backgroundColor: livro.cor }}
      >
        {/* Efeito de iluminação */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/20 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Botão de favorito */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            alternarFavorito(livro.id);
          }}
          aria-label={
            favorito
              ? "Remover dos favoritos"
              : "Adicionar aos favoritos"
          }
          className={`absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full text-2xl shadow-lg transition-all duration-300 hover:scale-110 ${
            favorito
              ? "bg-white text-red-500"
              : "bg-black/20 text-white backdrop-blur-sm hover:bg-white hover:text-red-500"
          }`}
        >
          {favorito ? "♥" : "♡"}
        </button>

        {/* Design da capa */}
        <div className="relative flex h-full w-full flex-col justify-between border border-white/40 p-5 text-center text-white transition-transform duration-500 group-hover:scale-105">
          <span className="text-xs uppercase tracking-[0.2em]">
            Lumi Collection
          </span>

          <div>
            <div className="mx-auto mb-5 h-px w-12 bg-white/70" />

            <h3 className="font-serif text-3xl leading-tight">
              {livro.titulo}
            </h3>

            <div className="mx-auto mt-5 h-px w-12 bg-white/70" />
          </div>

          <span className="text-xs tracking-widest">
            {livro.autor}
          </span>
        </div>

        {/* Indicador de detalhes */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full bg-[#172d27]/90 py-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">
          Clique para descobrir →
        </div>
      </div>

      {/* Informações do livro */}
      <div className="pt-5">
        <span className="text-xs font-bold uppercase tracking-widest text-[#a47743]">
          {livro.categoria}
        </span>

        <button
          onClick={() => abrirLivro(livro)}
          className="mt-2 block text-left text-xl font-semibold text-[#172d27] transition-colors duration-300 hover:text-[#a47743]"
        >
          {livro.titulo}
        </button>

        <p className="mt-1 text-sm text-stone-500">
          {livro.autor}
        </p>

        <p className="mt-3 text-sm leading-6 text-stone-600">
          {livro.descricao}
        </p>

        <button
          onClick={() => abrirLivro(livro)}
          className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a47743] transition-all duration-300 hover:gap-4"
        >
          Ver detalhes <span>→</span>
        </button>
      </div>
    </article>
  );
}