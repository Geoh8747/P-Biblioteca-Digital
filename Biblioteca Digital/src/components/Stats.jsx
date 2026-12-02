
import livros from "../data/livros";

export default function Stats() {
  const quantidadeLivros = livros.length;

  const quantidadeCategorias = [
    ...new Set(livros.map((livro) => livro.categoria)),
  ].length;

  const estatisticas = [
    {
      numero: String(quantidadeLivros).padStart(2, "0"),
      titulo: "Livros disponíveis",
      descricao: "Obras selecionadas para explorar",
    },
    {
      numero: String(quantidadeCategorias).padStart(2, "0"),
      titulo: "Categorias",
      descricao: "Diferentes estilos de leitura",
    },
    {
      numero: "∞",
      titulo: "Novas descobertas",
      descricao: "Histórias esperando por você",
    },
  ];

  return (
    <section className="border-y border-[#e5ded2] bg-[#faf8f2] px-8 py-16">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-3">
        {estatisticas.map((item, index) => (
          <div
            key={item.titulo}
            className={`group transition-all duration-300 hover:-translate-y-2 ${
              index !== 0
                ? "sm:border-l sm:border-[#e5ded2] sm:pl-10"
                : ""
            }`}
          >
            <span className="font-serif text-5xl text-[#a47743] transition-colors duration-300 group-hover:text-[#172d27]">
              {item.numero}
            </span>

            <h3 className="mt-4 text-lg font-bold text-[#172d27]">
              {item.titulo}
            </h3>

            <p className="mt-2 text-sm text-stone-500">
              {item.descricao}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
