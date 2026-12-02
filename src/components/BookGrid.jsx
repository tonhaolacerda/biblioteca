import { books } from "../data/books";
import BookCard from "./BookCard";

export default function BookGrid({ generoAtivo, emprestimos, aoEmprestar }) {
  const livrosVisiveis = generoAtivo === "Todos" ? books : books.filter((livro) => livro.genre === generoAtivo);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {livrosVisiveis.map((livro) => (
        <BookCard
          key={livro.id}
          livro={livro}
          emprestado={emprestimos.some((item) => item.id === livro.id)}
          aoEmprestar={aoEmprestar}
        />
      ))}
    </div>
  );
}
