export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#172d27] text-[#f5f0e6]">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10"></div>
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10"></div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-8 py-24 md:grid-cols-2 md:py-32">
        <div>
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#d5ae70]">
            <span className="h-px w-10 bg-[#d5ae70]"></span>
            Um mundo de possibilidades
          </span>

          <h1 className="mt-8 max-w-xl font-serif text-5xl leading-[1.15] md:text-7xl">
            Cada livro abre uma nova <span className="italic text-[#d5ae70]">porta.</span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-8 text-white/60">
            Descubra histórias extraordinárias, explore novos conhecimentos
            e encontre sua próxima grande leitura na Lumi.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#acervo"
              className="bg-[#d5ae70] px-8 py-4 text-sm font-bold text-[#172d27] transition duration-300 hover:bg-white hover:-translate-y-1"
            >
              Explorar biblioteca →
            </a>

            <span className="text-xs tracking-widest text-white/50">
              CONHECIMENTO PARA TODOS
            </span>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute h-80 w-80 rounded-full bg-[#d5ae70]/10 blur-3xl"></div>

          <div className="relative flex h-[420px] w-[290px] rotate-[-5deg] flex-col justify-between border border-white/20 bg-[#b17c4c] p-8 shadow-2xl transition duration-500 hover:rotate-0 hover:scale-105">
            <div className="border-b border-white/30 pb-5">
              <span className="text-xs uppercase tracking-[0.3em] text-white/80">
                Lumi Editorial
              </span>
            </div>

            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-white/70">
                Coleção especial
              </span>

              <h2 className="mt-5 font-serif text-5xl leading-tight text-white">
                O poder das histórias
              </h2>

              <div className="mt-6 h-1 w-16 bg-[#e5c58e]"></div>
            </div>

            <span className="text-xs uppercase tracking-[0.3em] text-white/80">
              Descubra. Leia. Imagine.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}