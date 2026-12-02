import { useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedBook from "./components/FeaturedBook";
import SectionTitle from "./components/SectionTitle";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import BookList from "./components/BookList";
import Footer from "./components/Footer";
import BookModal from "./components/BookModal";

function App() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [pesquisa, setPesquisa] = useState("");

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

      <SectionTitle />

      <SearchBar
        pesquisa={pesquisa}
        setPesquisa={setPesquisa}
      />

      <FilterBar
        categoriaSelecionada={categoriaSelecionada}
        setCategoriaSelecionada={setCategoriaSelecionada}
      />

      <div className="mx-auto flex max-w-7xl justify-end px-8 pb-8">
        <button
          onClick={() => setMostrarFavoritos(!mostrarFavoritos)}
          className={`rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 ${
            mostrarFavoritos
              ? "border-red-500 bg-red-500 text-white shadow-lg"
              : "border-[#d8d0c2] bg-white text-[#53635b] hover:border-red-400 hover:text-red-500"
          }`}
        >
          {mostrarFavoritos
            ? "♥ Ver todos os livros"
            : "♡ Meus favoritos"}
        </button>
      </div>

      <BookList
        categoriaSelecionada={categoriaSelecionada}
        pesquisa={pesquisa}
        favoritos={favoritos}
        alternarFavorito={alternarFavorito}
        mostrarFavoritos={mostrarFavoritos}
        abrirLivro={setLivroSelecionado}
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