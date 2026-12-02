
import livros from "../data/livros";

export default function Recommendations({ abrirLivro }) {
  const recomendados = [livros[7], livros[10], livros[6]];

  return (
    <section className="bg-[#172d27] px-8 py-24 text-[#faf8f2]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#d5ae70]">
              Curadoria Lumi
            </span>

            <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-tight md:text-6xl">
              Leituras que merecem sua atenção.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/60">
            Nossa seleção reúne histórias marcantes para quem deseja
            descobrir novos mundos e perspectivas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {recomendados.map((livro, index) => (
            <article
              key={livro.id}
              className="group cursor-pointer"
              onClick={() => abrirLivro(livro)}
            >
              <div
                className="relative flex h-[340px] items-center justify-center overflow-hidden p-8 transition duration-500 group-hover:-translate-y-2"
                style={{ backgroundColor: livro.cor }}
              >
                <span className="absolute left-5 top-5 text-xs font-bold tracking-widest text-white/70">
                  0{index + 1}
                </span>

                {livro.capa ? (
                  <img
                    src={livro.capa}
                    alt={`Capa de ${livro.titulo}`}
                    className="relative z-10 h-full max-w-full object-contain shadow-2xl transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <h3 className="font-serif text-3xl text-white">
                    {livro.titulo}
                  </h3>
                )}

                <span className="absolute bottom-5 right-5 text-2xl text-white transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>

              <div className="mt-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#d5ae70]">
                  {livro.categoria}
                </span>

                <h3 className="mt-2 font-serif text-2xl transition-colors group-hover:text-[#d5ae70]">
                  {livro.titulo}
                </h3>

                <p className="mt-2 text-sm text-white/50">
                  {livro.autor}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
