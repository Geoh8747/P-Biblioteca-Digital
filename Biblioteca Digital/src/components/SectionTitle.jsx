export default function SectionTitle() {
  return (
    <section className="mx-auto max-w-7xl px-8 pb-8 pt-20">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-800">
        Explore nossa coleção
      </span>

      <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="max-w-xl font-serif text-4xl text-stone-900 md:text-5xl">
          Um acervo para cada curiosidade.
        </h2>

        <p className="max-w-sm text-sm leading-6 text-stone-500">
          Obras selecionadas para inspirar, ensinar e despertar novas ideias.
        </p>
      </div>

      <div className="mt-8 h-px w-full bg-stone-300"></div>
    </section>
  );
}