import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { emit } from "../lib/eventBus";

export default function ReservationForm() {
  const [email, setEmail] = useState(""); 
  const [erro, setErro] = useState("");
  const [confirmacao, setConfirmacao] = useState("");

  function enviar(evento) {
    evento.preventDefault(); 
    const emailLimpo = email.trim();
    const posicaoArroba = emailLimpo.indexOf("@");
    const valido =
      posicaoArroba > 0 && emailLimpo.indexOf(".", posicaoArroba) > posicaoArroba + 1 && !emailLimpo.endsWith(".");

    if (!valido) {
      setConfirmacao("");
      setErro("Digite seu e-mail para continuar.");
      return;
    }
    setErro("");
    setConfirmacao(`Reserva registrada para ${emailLimpo}.`);
    emit(`Reserva enviada para ${emailLimpo}`);
    setEmail("");
  }

  function aoDigitar(evento) {
    setEmail(evento.target.value);
    setErro("");
  }

  return (
    <Card className="p-4">
      <h2 className="mb-3 border-b-2 border-amber-400 pb-1 font-serif text-lg font-bold">Reservar por e-mail</h2>
      <form onSubmit={enviar} noValidate className="flex flex-col gap-2">
        <Input type="email" placeholder="leitor@exemplo.com" value={email} onChange={aoDigitar} />
        {erro && <p className="text-sm text-red-600 dark:text-red-400">{erro}</p>}
        {confirmacao && <p className="text-sm text-emerald-700 dark:text-emerald-300">{confirmacao}</p>}
        <Button type="submit">Reservar</Button>
      </form>
    </Card>
  );
}
