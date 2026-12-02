export default function Footer() {
  return (
    <footer className="mt-10 bg-indigo-900 text-indigo-200 dark:bg-slate-900 dark:text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:justify-between">
        <p>Segunda a sexta, 8h às 18h · Sábado, 8h às 12h</p>
        <p>
          <a className="underline hover:text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400" href="#catalogo">
            Ir para o catálogo
          </a>
        </p>
      </div>
    </footer>
  );
}
