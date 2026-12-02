
import { useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedBook from "./components/FeaturedBook";
import Stats from "./components/Stats";
import Recommendations from "./components/Recommendations";
import SectionTitle from "./components/SectionTitle";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import BookList from "./components/BookList";
import Footer from "./components/Footer";
import BookModal from "./components/BookModal";

function App() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [pesquisa, setPesquisa] = useState("");
  const [ordenacao, setOrdenacao] = useState("padrao");

  const [favoritos, setFavoritos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lumi-favoritos")) || [];
    } catch {
      return [];
    }
  });

  const [mostrarFavoritos, setMostrarFavoritos] = useState(false);
  const [livroSelecionado, setLivroSelecionado] = useState(null);

  function alternarFavorito(id) {
    const novosFavoritos = favoritos.includes(id)
      ? favoritos.filter((favorito) => favorito !== id)
      : [...favoritos, id];

    setFavoritos(novosFavoritos);

    localStorage.setItem(
      "lumi-favoritos",
      JSON.stringify(novosFavoritos)
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f2]">
      <Header quantidadeFavoritos={favoritos.length} />

      <Hero />

      <FeaturedBook />

      <Stats />

      <Recommendations abrirLivro={setLivroSelecionado} />

      <SectionTitle />

      <SearchBar
        pesquisa={pesquisa}
        setPesquisa={setPesquisa}
      />

      <FilterBar
        categoriaSelecionada={categoriaSelecionada}
        setCategoriaSelecionada={setCategoriaSelecionada}
      />

      <div className="mx-auto mt-4 mb-12 flex max-w-7xl flex-col justify-between gap-6 border-y border-[#e5ded2] px-8 py-7 sm:flex-row sm:items-center">
        <button
          onClick={() => setMostrarFavoritos(!mostrarFavoritos)}
          className={`flex items-center justify-center gap-3 rounded-full border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 ${
            mostrarFavoritos
              ? "border-red-500 bg-red-500 text-white shadow-lg"
              : "border-[#d8d0c2] bg-white text-[#53635b] hover:border-red-400 hover:text-red-500"
          }`}
        >
          {mostrarFavoritos
            ? "♥ Ver todos os livros"
            : "♡ Meus favoritos"}

          {!mostrarFavoritos && (
            <span className="text-xs text-stone-400">
              ({favoritos.length})
            </span>
          )}
        </button>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <label
            htmlFor="ordenacao"
            className="text-xs font-bold uppercase tracking-widest text-[#53635b]"
          >
            Organizar catálogo
          </label>

          <select
            id="ordenacao"
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value)}
            className="min-w-[190px] rounded-md border border-[#ded7ca] bg-white px-5 py-3.5 text-sm text-[#172d27] outline-none transition hover:border-[#a47743] focus:border-[#a47743]"
          >
            <option value="padrao">Ordem padrão</option>
            <option value="titulo">Livro (A–Z)</option>
            <option value="autor">Autor (A–Z)</option>
          </select>
        </div>
      </div>

      <BookList
        categoriaSelecionada={categoriaSelecionada}
        pesquisa={pesquisa}
        favoritos={favoritos}
        alternarFavorito={alternarFavorito}
        mostrarFavoritos={mostrarFavoritos}
        abrirLivro={setLivroSelecionado}
        ordenacao={ordenacao}
      />

      <Footer />

      <BookModal
        livro={livroSelecionado}
        fecharModal={() => setLivroSelecionado(null)}
        favorito={
          livroSelecionado
            ? favoritos.includes(livroSelecionado.id)
            : false
        }
        alternarFavorito={alternarFavorito}
      />
    </main>
  );
}

export default App;
