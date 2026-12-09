export default function Header({ loanCount, darkMode, onToggleTheme }) {
return (
<header className="border-b border-[#d9d3c5] bg-[#fffdf7] dark:border-[#465247] dark:bg-[#202b23]">
<div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
<div>
<p className="text-xs font-bold uppercase tracking-[0.25em] text-[#9a684c]">
Acervo & leitura
</p>
<h1 className="mt-1 text-2xl font-bold text-[#28352b] dark:text-[#f5f0e4] sm:text-3xl">
Biblioteca Digital
</h1>
<p className="hidden text-sm text-[#6e766b] dark:text-[#c3cbbf] sm:block">
Um espaço para descobrir sua próxima leitura.
</p>
</div>
<div className="flex items-center gap-3">
<span className="rounded-full bg-[#e8e5d8] px-3 py-2 text-sm font-semibold text-[#40513e] dark:bg-[
#39483b] dark:text-[#f5f0e4]">
Empréstimos ({loanCount})
</span>
<button
type="button"
onClick={onToggleTheme}
className="rounded-full border border-[#b8bda9] px-3 py-2 text-sm font-semibold text-[#40513e]
transition hover:bg-[#e8e5d8] dark:border-[#687967] dark:text-[#f5f0e4] dark:hover:bg-[#39483b]"
aria-label="Alternar tema"
>
{darkMode ? "■ Claro" : "■ Escuro"}
</button>
</div>
</div>
</header>
);
}