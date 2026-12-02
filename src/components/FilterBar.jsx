import { genres } from "../data/books";

export default function FilterBar({ generoAtivo, aoSelecionarGenero }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 border-b-2 border-indigo-200 dark:border-slate-700">
      {genres.map((genero) => {
        const ativo = genero === generoAtivo;
        return (
          <button
            key={genero}
            aria-pressed={ativo}
            onClick={() => aoSelecionarGenero(genero)}
            className={`-mb-0.5 cursor-pointer border-b-4 pb-2 font-serif text-base focus:outline-none focus:ring-2 focus:ring-amber-500 ${
              ativo
                ? "border-amber-400 font-bold text-indigo-900 dark:text-amber-300"
                : "border-transparent text-indigo-500 hover:text-indigo-900 dark:text-slate-400 dark:hover:text-slate-100"
            }`}
          >
            {genero}
          </button>
        );
      })}
    </div>
  );
}
