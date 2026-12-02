import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { subscribe } from "../lib/eventBus";

export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([]);

  useEffect(() => {
    const cancelar = subscribe((evento) => {
      setAtividades((anterior) => [evento, ...anterior].slice(0, 5));
    });
    return cancelar; 
  }, []);

  return (
    <Card className="p-4">
      <h2 className="mb-3 border-b-2 border-amber-400 pb-1 font-serif text-lg font-bold">Atividade recente</h2>
      {atividades.length === 0 ? (
        <p className="text-sm text-indigo-500 dark:text-slate-400">Nenhuma ação ainda.</p>
      ) : (
        <ul className="flex flex-col gap-1 text-sm">
          {atividades.map(({ id, message }) => (
            <li key={id}>{message}</li>
          ))}
        </ul>
      )}
    </Card>
  );
}
