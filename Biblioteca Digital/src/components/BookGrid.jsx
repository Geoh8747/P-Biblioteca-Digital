import BookCard from "./BookCard.jsx";
export default function BookGrid({ books, loans, onLoan }) {
if (books.length === 0) {
return (
<p className="rounded-xl bg-[#fffdf7] p-6 text-center text-[#6e766b] dark:bg-[#263329] dark:text-[#c3cbbf]
">
Nenhum livro encontrado neste gênero.
</p>
);
}
return (
<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
{books.map((book) => (
<BookCard
key={book.id}
book={book}
isLoaned={loans.some((loan) => loan.id === book.id)}
onLoan={onLoan}
/>
))}
</div>
);
}