export default function BookCard({ livro }) {
  return (
    <article className="group">
      <div
        className="flex h-72 items-center justify-center p-8 shadow-md transition duration-300 group-hover:-translate-y-2 group-hover:shadow-xl"
        style={{ backgroundColor: livro.cor }}
      >
        <div className="flex h-full w-full flex-col justify-between border border-white/40 p-5 text-center text-white">
          <span className="text-xs uppercase tracking-[0.2em]">
            Lumi Collection
          </span>

          <h3 className="font-serif text-3xl leading-tight">
            {livro.titulo}
          </h3>

          <span className="text-xs tracking-widest">
            {livro.autor}
          </span>
        </div>
      </div>

      <div className="pt-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-amber-800">
          {livro.categoria}
        </span>

        <h3 className="mt-2 text-xl font-semibold text-stone-900">
          {livro.titulo}
        </h3>

        <p className="mt-1 text-sm text-stone-500">
          {livro.autor}
        </p>

        <p className="mt-3 text-sm leading-6 text-stone-600">
          {livro.descricao}
        </p>
      </div>
    </article>
  );
}