export default function Footer() {
  return (
    <footer className="bg-stone-900 px-8 py-14 text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <h2 className="text-3xl font-bold text-white">
            LUMI<span className="text-amber-500">.</span>
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-6 text-stone-400">
            Um espaço dedicado à descoberta de histórias e conhecimento.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white">Navegação</h3>
          <ul className="mt-4 space-y-3 text-sm text-stone-400">
            <li><a href="#" className="hover:text-amber-400">Início</a></li>
            <li><a href="#acervo" className="hover:text-amber-400">Acervo</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white">Sobre a Lumi</h3>
          <p className="mt-4 text-sm leading-6 text-stone-400">
            Biblioteca digital criada para aproximar leitores de novas ideias.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-stone-700 pt-6 text-xs text-stone-500">
        © 2026 Lumi Biblioteca Digital. Todos os direitos reservados.
      </div>
    </footer>
  );
}