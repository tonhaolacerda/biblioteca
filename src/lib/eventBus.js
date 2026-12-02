const ouvintes = new Set();

export function subscribe(ouvinte) {
  ouvintes.add(ouvinte);
  return () => ouvintes.delete(ouvinte);
}

let proximoId = 1;


export function emit(message) {
  const evento = { id: proximoId++, message };
  ouvintes.forEach((ouvinte) => ouvinte(evento));
}
