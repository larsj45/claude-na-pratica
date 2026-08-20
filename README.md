# Claude na Prática

Repositório de demonstração da aula **Claude na Prática — Nível III**.

O projeto mostra o percurso completo de uma ideia até um software publicado:

`briefing → Claude Code → revisão → Git → GitHub → Vercel`

## O que o software faz

A pessoa descreve uma ideia, o público e a tarefa que precisa ficar mais simples.
O aplicativo devolve o escopo de um primeiro sprint: problema, primeira versão,
três passos, o que fica de fora e o critério de sucesso.

## Abrir no computador

Abra `index.html` no navegador. O projeto não exige instalação, conta, API,
Node.js ou npm.

Para usar um servidor local pelo Terminal, uma opção é:

```bash
python3 -m http.server 8000
```

Depois, abra `http://localhost:8000`.

## Arquivos para começar

- `BRIEFING.md`: o pedido original do produto.
- `PROMPTS.md`: sequência curta para trabalhar com o Claude Code.
- `index.html`: conteúdo e estrutura da página.
- `style.css`: identidade visual e responsividade.
- `script.js`: comportamento do aplicativo.

## Princípio da demo

Esta é uma primeira versão deliberadamente pequena. Login, banco de dados,
pagamentos e integrações externas ficam fora do escopo inicial.
