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

<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/e174e963-0c88-45c1-a042-b2fe059dd829" />
<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/6d759877-0aa3-47a1-87d5-92fdceeaf3f9" />
<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/f336892f-72bd-40eb-b996-f5badf97468c" />


## Commits

(HEAD -> main, origin/main, origin/HEAD) docs: adiciona README com decisões técnicas e resposta do RF7
feat: painel de atividade com event bus (Observer) e useEffect com cleanup
feat: formulário de reserva com input controlado e validação de e-mail
feat: filtro por gênero com estado elevado e empréstimos com contador
feat: grade responsiva de livros com header e footer
feat: adiciona componentes Button, Input e Card no estilo shadcn/ui
feat: adiciona catálogo de livros e gêneros em módulo separado
chore: cria projeto com Vite, React 18 e Tailwind v4
