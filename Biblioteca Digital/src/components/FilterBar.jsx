export default function FilterBar({ genres, activeGenre, onChangeGenre }) {
return (
<section aria-label="Filtros por gênero" className="mb-7">
<h2 className="mb-3 text-lg font-bold text-[#28352b] dark:text-[#f5f0e4]">
Explore por gênero
</h2>
<div className="flex flex-wrap gap-2">
{genres.map((genre) => (
<button
key={genre}
type="button"
aria-pressed={activeGenre === genre}
onClick={() => onChangeGenre(genre)}

className={`rounded-full px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 focus-
visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c77953] ${

activeGenre === genre
? "bg-[#40513e] text-white"
: "bg-[#e8e5d8] text-[#40513e] hover:bg-[#d9d7c7] dark:bg-[#39483b] dark:text-[#f5f0e4] dark:hover:bg-[#4b5b4c]"
}`} > {genre}
</button> ))}
</div>
</section>
);
}