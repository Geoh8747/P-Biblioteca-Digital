export default function Header() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          LUMI<span className="text-amber-700">.</span>
        </h1>

        <nav className="flex gap-8 text-sm font-medium text-stone-600">
          <a href="#" className="hover:text-amber-700">Início</a>
          <a href="#" className="hover:text-amber-700">Acervo</a>
          <a href="#" className="hover:text-amber-700">Sobre</a>
        </nav>

        <span className="text-xs uppercase tracking-widest text-stone-500">
          Biblioteca digital
        </span>
      </div>
    </header>
  );
}