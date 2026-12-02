export default function FeaturedBook() {
  return (
    <section className="bg-[#f5f0e6] px-8 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47743]">
            Escolha da semana
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#172d27] md:text-5xl">
            Uma boa história pode mudar sua perspectiva.
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-stone-600">
            Explore obras que atravessam gerações e descubra autores
            que transformaram a maneira como enxergamos o mundo.
          </p>

          <a
            href="#acervo"
            className="mt-8 inline-flex items-center gap-3 border-b-2 border-[#a47743] pb-2 text-sm font-bold text-[#172d27] transition hover:gap-5"
          >
            Descobrir livros <span>→</span>
          </a>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute -bottom-5 -right-2 h-64 w-64 bg-[#d9c5a5]"></div>

          <div className="relative flex h-80 w-64 flex-col justify-between bg-[#526b58] p-7 text-white shadow-2xl transition duration-500 hover:-translate-y-3 hover:rotate-2">
            <span className="text-xs uppercase tracking-[0.3em]">
              Lumi recomenda
            </span>

            <h3 className="font-serif text-4xl leading-tight">
              Grandes histórias, grandes descobertas.
            </h3>

            <span className="border-t border-white/40 pt-4 text-xs uppercase tracking-widest">
              Edição especial
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}