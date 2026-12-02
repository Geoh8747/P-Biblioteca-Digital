export default function Header({ quantidadeFavoritos = 0 }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e8e1d5] bg-[#faf8f2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <a
          href="#"
          className="text-3xl font-bold tracking-tight text-[#172d27]"
        >
          LUMI<span className="text-[#b17c4c]">.</span>
        </a>

        <nav className="hidden items-center gap-10 text-sm font-medium text-[#53635b] md:flex">
          <a href="#" className="transition hover:text-[#b17c4c]">
            Início
          </a>

          <a href="#acervo" className="transition hover:text-[#b17c4c]">
            Explorar livros
          </a>

          <a href="#sobre" className="transition hover:text-[#b17c4c]">
            Sobre nós
          </a>
        </nav>

        <div className="flex items-center gap-5">
          <span className="hidden text-sm text-[#53635b] sm:inline-flex">
            <span className="mr-2 text-red-500">♥</span>
            {quantidadeFavoritos} favoritos
          </span>

          <a
            href="#acervo"
            className="border border-[#172d27] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#172d27] transition hover:bg-[#172d27] hover:text-white"
          >
            Nosso acervo
          </a>
        </div>
      </div>
    </header>
  );
}