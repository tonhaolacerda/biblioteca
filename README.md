# Estante Aberta

Catálogo de biblioteca com React 18 + Vite + Tailwind CSS v4 + componentes no estilo shadcn/ui (Trabalho 02).

## Como rodar

```bash
npm install
npm run dev
npm run build
```

## Decisões técnicas

- Catálogo em `src/data/books.js` (12 livros, 6 gêneros + "Todos"), fora do JSX.
- `generoAtivo` e `emprestimos` ficam no `App` (lifting state up). A `FilterBar` não tem estado próprio.
- O contador `Empréstimos (n)` é `emprestimos.length`: não existe segundo estado.
- Empréstimo usa spread (`[...anterior, livro]`) e devolução usa `filter`. Nunca `push`.
- Dark mode: `@custom-variant dark` no `index.css` e classe `dark` na `div` raiz do `App`.
- `Button`, `Input` e `Card` ficam em `src/components/ui/`.
- Sem persistência: os empréstimos somem ao recarregar.

## RF7 — Ordem no console

Ao clicar em "Consultar disponibilidade", o console mostra:

```
sincrono
microtask
macrotask
```

O `console.log('sincrono')` roda direto na **call stack**. Quando a stack esvazia, o event loop executa primeiro as **microtasks** (o `.then` da Promise) e só depois a próxima **macrotask** (o callback do `setTimeout`, mesmo com 0 ms).

## Observer (RF8)

```mermaid
flowchart LR
  A[App / BookCard / ReservationForm] -->|emit| BUS[(eventBus)]
  BUS -->|listener| P[ActivityPanel]
  P -->|useEffect: subscribe| BUS
  P -.->|cleanup: unsubscribe| BUS
```

## Capturas de tela

(adicionar: desktop, celular e tema escuro)

## Commits

(colar a saída de `git log --oneline`)
