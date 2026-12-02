import { useState } from "react";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";
import ActivityPanel from "./components/ActivityPanel";
import Footer from "./components/Footer";
import { Button } from "./components/ui/button";
import { emit } from "./lib/eventBus";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [mostrarAtividade, setMostrarAtividade] = useState(true);

  function selecionarGenero(genero) {
    setGeneroAtivo(genero);
    emit(`Filtro aplicado: ${genero}`);
  }

  function emprestar(livro) {
    
    if (!livro.available || emprestimos.some((item) => item.id === livro.id)) return;
    setEmprestimos((anterior) => [...anterior, livro]); 
    emit(`Livro emprestado: ${livro.title}`);
  }

  function devolver(idLivro) {
    const livro = emprestimos.find((item) => item.id === idLivro);
    setEmprestimos((anterior) => anterior.filter((item) => item.id !== idLivro));
    emit(`Livro devolvido: ${livro.title}`);
  }

  return (
   
    <div className={temaEscuro ? "dark" : ""}>
      <div className="min-h-screen bg-indigo-50 text-indigo-950 dark:bg-slate-950 dark:text-slate-100">
        <Header
          totalEmprestimos={emprestimos.length}
          temaEscuro={temaEscuro}
          aoAlternarTema={() => setTemaEscuro(!temaEscuro)}
        />
        <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[280px_1fr]">
          <section id="catalogo" className="flex flex-col gap-4">
            <FilterBar generoAtivo={generoAtivo} aoSelecionarGenero={selecionarGenero} />
            <BookGrid generoAtivo={generoAtivo} emprestimos={emprestimos} aoEmprestar={emprestar} />
          </section>
          <aside className="flex flex-col gap-4 lg:order-first">
            <LoanPanel emprestimos={emprestimos} aoDevolver={devolver} />
            <ReservationForm />
            <Button variant="outline" onClick={() => setMostrarAtividade(!mostrarAtividade)}>
              {mostrarAtividade ? "Ocultar atividade" : "Mostrar atividade"}
            </Button>
            {mostrarAtividade && <ActivityPanel />}
          </aside>
        </main>
        <Footer />
      </div>
    </div>
  );
}
