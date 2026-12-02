import { Button } from "./ui/button";

export default function Header({ totalEmprestimos, temaEscuro, aoAlternarTema }) {
  return (
    <header className="bg-indigo-900 text-indigo-50 dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-5">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-wide">Estante Aberta</h1>
          <span className="hidden text-sm text-indigo-200 sm:inline dark:text-slate-400">
            Biblioteca comunitária de leitura e empréstimo
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-amber-400 px-3 py-1 text-sm font-bold text-indigo-950">
            {`Empréstimos (${totalEmprestimos})`}
          </span>
          <Button variant="outline" className="border-indigo-200 text-indigo-50 hover:bg-indigo-800" onClick={aoAlternarTema}>
            {temaEscuro ? "Tema claro" : "Tema escuro"}
          </Button>
        </div>
      </div>
    </header>
  );
}
