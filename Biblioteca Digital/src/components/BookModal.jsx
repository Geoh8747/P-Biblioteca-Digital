import { useEffect } from "react";

export default function BookModal({
  livro,
  fecharModal,
  favorito,
  alternarFavorito,
}) {
  useEffect(() => {
    if (!livro) return;

    function fecharComEsc(evento) {
      if (evento.key === "Escape") {
        fecharModal();
      }
    }

    document.addEventListener("keydown", fecharComEsc);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", fecharComEsc);
      document.body.style.overflow = "auto";
    };
  }, [livro, fecharModal]);

  if (!livro) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101a16]/75 p-4 backdrop-blur-md"
      onClick={fecharModal}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl animate-[fadeInUp_0.35s_ease-out_both] overflow-y-auto bg-[#faf8f2] shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={fecharModal}
          aria-label="Fechar detalhes"
          className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl text-stone-700 shadow-md transition duration-300 hover:rotate-90 hover:bg-[#172d27] hover:text-white"
        >
          ×
        </button>

        {/* Capa */}
        <div
          className="relative flex min-h-[420px] items-center justify-center overflow-hidden p-10"
          style={{ backgroundColor: livro.cor }}
        >
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/20" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full border border-white/20" />

          <div className="relative flex h-[340px] w-full max-w-[260px] flex-col justify-between border border-white/40 p-7 text-center text-white shadow-2xl transition duration-500 hover:rotate-2 hover:scale-105">
            <span className="text-xs uppercase tracking-[0.3em]">
              Lumi Collection
            </span>

            <div>
              <div className="mx-auto mb-6 h-px w-14 bg-white/70" />

              <h2 className="font-serif text-4xl leading-tight">
                {livro.titulo}
              </h2>

              <div className="mx-auto mt-6 h-px w-14 bg-white/70" />
            </div>

            <span className="text-xs tracking-widest">
              {livro.autor}
            </span>
          </div>
        </div>

        {/* Informações */}
        <div className="flex flex-col justify-center p-8 md:p-12">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#a47743]" />

            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47743]">
              {livro.categoria}
            </span>
          </div>

          <h2 className="mt-6 font-serif text-4xl leading-tight text-[#172d27]">
            {livro.titulo}
          </h2>

          <p className="mt-4 text-sm text-stone-500">
            Uma obra de <strong className="text-[#53635b]">{livro.autor}</strong>
          </p>

          <div className="my-8 h-px w-full bg-[#e5ded2]" />

          <span className="text-xs font-bold uppercase tracking-widest text-[#a47743]">
            Sobre a obra
          </span>

          <p className="mt-4 text-sm leading-8 text-stone-600">
            {livro.descricao}
          </p>

          <div className="mt-9 flex flex-col gap-3">
            <button
              onClick={() => alternarFavorito(livro.id)}
              className={`flex w-full items-center justify-center gap-3 px-5 py-4 text-sm font-bold transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                favorito
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "bg-[#172d27] text-white hover:bg-[#29483d]"
              }`}
            >
              <span className="text-lg">
                {favorito ? "♥" : "♡"}
              </span>

              {favorito
                ? "Remover dos favoritos"
                : "Adicionar aos favoritos"}
            </button>

            <button
              onClick={fecharModal}
              className="w-full border border-[#d8d0c2] px-5 py-4 text-sm font-semibold text-[#53635b] transition hover:border-[#172d27] hover:bg-[#f0ece3] hover:text-[#172d27]"
            >
              Voltar ao catálogo
            </button>
          </div>

          <p className="mt-7 text-center text-[10px] uppercase tracking-[0.25em] text-stone-400">
            Lumi Biblioteca Digital
          </p>
        </div>
      </div>
    </div>
  );
}