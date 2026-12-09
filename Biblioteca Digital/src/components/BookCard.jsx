
import { useState } from "react";

export default function BookCard({ book, isLoaned, onLoan }) {
  const [availability, setAvailability] = useState("idle");

  function checkAvailability() {
    setAvailability("loading");

    new Promise((resolve) => {
      setTimeout(() => {
        resolve(book.available && !isLoaned);
      }, 700);
    }).then((isAvailable) => {
      setAvailability(isAvailable ? "available" : "unavailable");
    });
  }

  const canBorrow = book.available && !isLoaned;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#c9c3b3] bg-[#f5f1e7] p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-[#465247] dark:bg-[#263329]">

      {/* Capa original do livro */}
      <div className="mb-5 flex h-56 items-center justify-center overflow-hidden rounded-xl bg-[#ded8c9] dark:bg-[#39483b]">
        <img
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="flex-1">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#875438] dark:text-[#e0ad83]">
          {book.genre}
        </p>

        <h3 className="text-lg font-bold leading-snug text-[#28352b] dark:text-[#f5f0e4]">
          {book.title}
        </h3>

        <p className="mt-1 text-sm text-[#505c50] dark:text-[#c3cbbf]">
          {book.author}
        </p>

        <p className="mt-3 text-sm text-[#505c50] dark:text-[#c3cbbf]">
          {book.pages} páginas
        </p>
      </div>

      <div className="mt-4 space-y-2 border-t border-[#d3cbbb] pt-3 dark:border-[#465247]">

        {availability === "loading" && (
          <p className="text-sm font-semibold text-[#805b36] dark:text-[#e5c18e]" role="status">
            Consultando disponibilidade...
          </p>
        )}

        {availability === "available" && (
          <p className="text-sm font-semibold text-green-800 dark:text-green-300">
            Livro disponível!
          </p>
        )}

        {availability === "unavailable" && (
          <p className="text-sm font-semibold text-red-800 dark:text-red-300">
            Livro emprestado ou indisponível.
          </p>
        )}

        {isLoaned && (
          <p className="text-sm font-semibold text-red-800 dark:text-red-300">
            Este livro está emprestado por você.
          </p>
        )}

        <button
          type="button"
          onClick={() => onLoan(book)}
          disabled={!canBorrow}
          className="w-full rounded-lg bg-[#40513e] px-4 py-2 font-semibold text-white transition hover:bg-[#30402f] disabled:cursor-not-allowed disabled:bg-[#858b7d] dark:disabled:bg-[#596458]"
        >
          {isLoaned
            ? "Já emprestado por você"
            : !book.available
              ? "Indisponível para empréstimo"
              : "Emprestar livro"}
        </button>

        <button
          type="button"
          onClick={checkAvailability}
          disabled={availability === "loading"}
          className="w-full rounded-lg border border-[#65765e] bg-[#e5e4d6] px-4 py-2 font-semibold text-[#30402f] transition hover:bg-[#d4d9c8] disabled:cursor-wait disabled:opacity-60 dark:border-[#687967] dark:bg-[#39483b] dark:text-[#f5f0e4] dark:hover:bg-[#4a5a4a]"
        >
          Ver disponibilidade
        </button>
      </div>
    </article>
  );
}

