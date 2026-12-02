
export default function FeaturedBook() {
  return (
    <section className="bg-[#f5f0e6] px-8 py-20">
      <div className="mx-auto max-w-7xl">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47743]">
          Escolha da semana
        </span>

        <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight text-[#172d27] md:text-6xl">
          Uma boa história pode mudar sua perspectiva.
        </h2>

        <p className="mt-6 max-w-xl text-base leading-8 text-stone-600">
          Explore obras que atravessam gerações e descubra autores
          que transformaram a maneira como enxergamos o mundo.
        </p>

        <a
          href="#acervo"
          className="mt-8 inline-flex items-center gap-3 border-b-2 border-[#a47743] pb-2 text-sm font-bold text-[#172d27] transition-all duration-300 hover:gap-5"
        >
          Descobrir livros <span>→</span>
        </a>
      </div>
    </section>
  );
}
