import livros from "../data/livros";
import BookCard from "./BookCard";

export default function BookList() {
  return (
    <section id="acervo" className="mx-auto max-w-7xl px-8 pb-24">
      <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {livros.map((livro) => (
          <BookCard key={livro.id} livro={livro} />
        ))}
      </div>
    </section>
  );
}