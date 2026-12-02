import { Button } from "./ui/button";
import { Card } from "./ui/card";

export default function LoanPanel({ emprestimos, aoDevolver }) {
  return (
    <Card className="p-4">
      <h2 className="mb-3 border-b-2 border-amber-400 pb-1 font-serif text-lg font-bold">Empréstimos ativos</h2>
      {emprestimos.length === 0 ? (
        <p className="text-sm text-indigo-500 dark:text-slate-400">Nenhum livro emprestado.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {emprestimos.map(({ id, title }) => (
            <li key={id} className="flex items-center justify-between gap-2 text-sm">
              <span>{title}</span>
              <Button variant="outline" onClick={() => aoDevolver(id)}>
                Devolver
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
