import { useState } from "react";

export default function Header({ quantidadeFavoritos = 0 }) {
  const [menuAberto, setMenuAberto] = useState(false);

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#e8e1d5] bg-[#faf8f2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-8">
        <a
          href="#"
          onClick={fecharMenu}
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
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <span className="text-sm text-[#53635b]">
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

        <button
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          className="flex h-11 w-11 items-center justify-center border border-[#ded7ca] text-2xl text-[#172d27] transition hover:bg-[#172d27] hover:text-white md:hidden"
        >
          {menuAberto ? "×" : "☰"}
        </button>
      </div>

      {menuAberto && (
        <nav className="border-t border-[#e8e1d5] bg-[#faf8f2] px-6 py-6 shadow-lg md:hidden">
          <div className="flex flex-col gap-5 text-sm font-semibold text-[#53635b]">
            <a href="#" onClick={fecharMenu} className="hover:text-[#b17c4c]">
              Início
            </a>

            <a
              href="#acervo"
              onClick={fecharMenu}
              className="hover:text-[#b17c4c]"
            >
              Explorar livros
            </a>

            <a
              href="#sobre"
              onClick={fecharMenu}
              className="hover:text-[#b17c4c]"
            >
              Sobre nós
            </a>

            <div className="border-t border-[#e8e1d5] pt-5 text-[#a47743]">
              ♥ {quantidadeFavoritos} favoritos
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}