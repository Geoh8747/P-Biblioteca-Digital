import Header from "./components/Header";
import Hero from "./components/Hero";
import SectionTitle from "./components/SectionTitle";
import BookList from "./components/BookList";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="min-h-screen bg-[#f8f7f4] selection:bg-amber-200 selection:text-stone-900">
      <Header />
      <Hero />
      <SectionTitle />
      <BookList />
      <Footer />
    </main>
  );
}

export default App;