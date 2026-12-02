import Header from "./components/Header";
import Hero from "./components/Hero";
import SectionTitle from "./components/SectionTitle";
import BookList from "./components/BookList";

function App() {
  return (
    <main className="min-h-screen bg-[#f8f7f4]">
      <Header />
      <Hero />
      <SectionTitle />
      <BookList />
    </main>
  );
}

export default App;