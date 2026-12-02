
import livros from "../data/livros";
import BookCard from "./BookCard";

export default function BookList({
  categoriaSelecionada,
  pesquisa,
  favoritos,
  alternarFavorito,
  mostrarFavoritos,
  abrirLivro,
  ordenacao,
}) {
  const livrosFiltrados = livros
    .filter((livro) => {
      const correspondeCategoria =
        categoriaSelecionada === "Todos" ||
        livro.categoria === categoriaSelecionada;

      const correspondePesquisa =
        livro.titulo.toLowerCase().includes(pesquisa.toLowerCase()) ||
        livro.autor.toLowerCase().includes(pesquisa.toLowerCase());

      const correspondeFavorito =
        !mostrarFavoritos || favoritos.includes(livro.id);

      return (
        correspondeCategoria &&
        correspondePesquisa &&
        correspondeFavorito
      );
    })
    .sort((a, b) => {
      if (ordenacao === "titulo") {
        return a.titulo.localeCompare(b.titulo, "pt-BR");
      }

      if (ordenacao === "autor") {
        return a.autor.localeCompare(b.autor, "pt-BR");
      }

      return a.id - b.id;
    });

  return (
    <section
      id="acervo"
      className="w-full px-6 pb-24 sm:px-8 xl:px-12 2xl:px-16"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#ded7ca] pb-5 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a47743]">
            Nossa biblioteca
          </span>

          <h2 className="mt-3 font-serif text-3xl text-[#172d27]">
            {mostrarFavoritos
              ? "Seus livros favoritos"
              : "Livros para descobrir"}
          </h2>
        </div>

        <span className="text-sm text-stone-500">
          {livrosFiltrados.length} livros encontrados
        </span>
      </div>

      {livrosFiltrados.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {livrosFiltrados.map((livro) => (
            <BookCard
              key={livro.id}
              livro={livro}
              favorito={favoritos.includes(livro.id)}
              alternarFavorito={alternarFavorito}
              abrirLivro={abrirLivro}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <span className="text-4xl">♡</span>

          <h3 className="mt-4 font-serif text-2xl text-[#172d27]">
            {mostrarFavoritos
              ? "Você ainda não tem favoritos"
              : "Nenhum livro encontrado"}
          </h3>

          <p className="mt-2 text-sm text-stone-500">
            {mostrarFavoritos
              ? "Clique no coração de um livro para adicioná-lo à sua coleção."
              : "Tente pesquisar outro título, autor ou categoria."}
          </p>
        </div>
      )}
    </section>
  );
}
