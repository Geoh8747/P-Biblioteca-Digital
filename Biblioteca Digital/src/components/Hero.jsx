export default function Hero() {
  return (
    <section className="bg-[#eae4d9]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-8 py-24 md:grid-cols-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-800">
            Conhecimento sem limites
          </span>

          <h2 className="mt-6 text-5xl font-semibold leading-tight text-stone-900 md:text-6xl">
            Histórias que
            <br />
            merecem ser
            <br />
            descobertas.
          </h2>

          <p className="mt-6 max-w-md text-base leading-7 text-stone-600">
            Explore um universo de livros, autores e ideias em um só lugar.
            Sua próxima leitura começa aqui.
          </p>

          <a
            href="#acervo"
            className="mt-8 inline-block bg-stone-900 px-7 py-4 text-sm font-semibold text-white transition hover:bg-amber-800"
          >
            Explorar acervo
          </a>
        </div>

        <div className="flex justify-center">
          <div className="flex h-80 w-72 rotate-3 items-center justify-center bg-[#b68d62] p-8 shadow-2xl md:h-96 md:w-80">
            <div className="flex h-full w-full flex-col justify-between border border-white/50 p-6 text-center text-white">
              <span className="text-xs uppercase tracking-[0.3em]">
                Lumi apresenta
              </span>

              <span className="text-4xl font-serif leading-tight">
                O prazer de descobrir
              </span>

              <span className="text-xs uppercase tracking-widest">
                Biblioteca digital
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}