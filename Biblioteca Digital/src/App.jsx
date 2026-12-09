import { useMemo, useState } from "react";
import { books, genres } from "./data/books.js";
import { emit } from "./lib/eventBus.js";
import Header from "./components/Header.jsx";
import FilterBar from "./components/FilterBar.jsx";
import BookGrid from "./components/BookGrid.jsx";
import LoanPanel from "./components/LoanPanel.jsx";
import ReservationForm from "./components/ReservationForm.jsx";
import ActivityPanel from "./components/ActivityPanel.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
const [activeGenre, setActiveGenre] = useState("Todos");
const [loans, setLoans] = useState([]);
const [darkMode, setDarkMode] = useState(false);
const filteredBooks = useMemo(() => {
if (activeGenre === "Todos") return books;
return books.filter((book) => book.genre === activeGenre);
}, [activeGenre]);
function handleLoan(book) {
const alreadyLoaned = loans.some((loan) => loan.id === book.id);
if (alreadyLoaned || !book.available) return;
setLoans((current) => [...current, book]);
emit({
id: Date.now(),
message: `Empréstimo realizado: ${book.title}`,
date: new Date().toLocaleString("pt-BR"),
});
}
function handleReturn(book) {
setLoans((current) => current.filter((loan) => loan.id !== book.id));
emit({
id: Date.now(),
message: `Livro devolvido: ${book.title}`,
date: new Date().toLocaleString("pt-BR"),
});
}
return (
<div className={darkMode ? "dark min-h-screen" : "min-h-screen"}>
<div className="min-h-screen bg-[#f6f3eb] transition-colors dark:bg-[#18221b]">
<Header
loanCount={loans.length}
darkMode={darkMode}
onToggleTheme={() => setDarkMode((current) => !current)}
/>
<main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
<section>
<p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#a56d4d]">
Catálogo
</p>
<h2 className="text-3xl font-bold text-[#28352b] dark:text-[#f5f0e4]">
Encontre sua próxima leitura
</h2>
<p className="mt-2 max-w-2xl text-[#6e766b] dark:text-[#c3cbbf]">
Explore os livros disponíveis e consulte a situação de cada título.
</p>
</section>
<section>
<FilterBar
genres={genres}
activeGenre={activeGenre}
onChangeGenre={setActiveGenre}
/>
<BookGrid
books={filteredBooks}
loans={loans}
onLoan={handleLoan}
/>
</section>
<div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
<LoanPanel loans={loans} onReturn={handleReturn} />
<ActivityPanel />
</div>
<ReservationForm />
</main>
<Footer />
</div>
</div>
);
}