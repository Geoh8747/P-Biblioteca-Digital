export default function LoanPanel({ loans, onReturn }) {
return (
<section className="rounded-2xl border border-[#ded8c9] bg-[#fffdf7] p-5 dark:border-[#465247] dark:bg-[
#263329]">
<h2 className="text-xl font-bold text-[#28352b] dark:text-[#f5f0e4]">
Meus empréstimos
</h2>
{loans.length === 0 ? (
<p className="mt-3 text-sm text-[#6e766b] dark:text-[#c3cbbf]">
Você ainda não possui livros emprestados.
</p>
) : (
<ul className="mt-3 space-y-3">
{loans.map((book) => (
<li
key={book.id}
className="flex flex-col justify-between gap-2 border-b border-[#e5dfd2] pb-3 sm:flex-row sm:
items-center dark:border-[#465247]"
>
<div>
<p className="font-semibold text-[#28352b] dark:text-[#f5f0e4]">
{book.title}
</p>
<p className="text-sm text-[#6e766b] dark:text-[#c3cbbf]">
{book.author}
</p>
</div>
<button
type="button"
onClick={() => onReturn(book)}
className="rounded-lg border border-[#b76e50] px-3 py-2 text-sm font-semibold text-[#98583f]
transition hover:bg-[#f3e5dc] dark:text-[#f0b79b] dark:hover:bg-[#49352d]"
>
Devolver
</button>
</li>
))}
</ul>
)}
</section>
);
}