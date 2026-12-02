import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { emit } from "../lib/eventBus";

const coresLombada = {
  Terror: "bg-red-800",
  Aventura: "bg-emerald-700",
  Biografia: "bg-sky-700",
  Ciência: "bg-violet-700",
  Infantil: "bg-amber-500",
  Quadrinhos: "bg-pink-600",
};

function consultarDisponibilidade(livro) {
  setTimeout(() => console.log("macrotask"), 0);
  Promise.resolve().then(() => console.log("microtask"));
  console.log("sincrono");
  return new Promise((resolver) => setTimeout(() => resolver(livro.available), 800));
}

export default function BookCard({ livro, emprestado, aoEmprestar }) {
  const { title, author, genre, pages, available } = livro;
  const [situacao, setSituacao] = useState("");

  async function consultar() {
    setSituacao("Consultando...");
    const disponivel = await consultarDisponibilidade(livro);
    setSituacao(disponivel ? "Disponível para empréstimo" : "Indisponível no momento");
    emit(`Consulta concluída: ${title}`);
  }

  return (
    <Card className="group flex overflow-hidden transition-shadow hover:shadow-xl hover:shadow-indigo-200 dark:hover:shadow-none">
      <div
        className={`flex w-12 shrink-0 items-center justify-center text-white transition-all duration-300 group-hover:w-20 ${coresLombada[genre]}`}
      >
        <span className="font-serif text-3xl font-bold">{title[0]}</span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="font-serif text-lg font-bold leading-tight">{title}</h2>
        <p className="text-sm text-indigo-700 dark:text-slate-400">{author}</p>
        <p className="text-xs text-indigo-400 dark:text-slate-500">{`${genre} · ${pages} páginas`}</p>
        <p className="min-h-5 text-sm font-medium">{situacao}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Button disabled={!available || emprestado} onClick={() => aoEmprestar(livro)}>
            {emprestado ? "Emprestado" : "Emprestar"}
          </Button>
          <Button variant="outline" disabled={situacao === "Consultando..."} onClick={consultar}>
            Consultar disponibilidade
          </Button>
        </div>
      </div>
    </Card>
  );
}
