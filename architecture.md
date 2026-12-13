# Educação é Mais — Arquitetura

A plataforma é uma aplicação web React 19 + Vite no cliente, Express + tRPC no servidor e autenticação OAuth Manus. A persistência foi migrada para SQLite local usando `node:sqlite` (`DatabaseSync`), sem driver nativo adicional. O arquivo de dados é `data/educacao-e-mais.sqlite`; o schema e o seed são criados de forma idempotente por `server/db.ts` a partir de `data/content-seed.json`.

O backend mantém a camada de domínio em `server/db.ts` e `server/notifications.ts`. Quizzes, questões, alternativas, tentativas, respostas, progresso, badges, ranking, desafios diários, streaks e notificações são tabelas SQLite. Os endpoints continuam expostos por tRPC em `/api/trpc`, enquanto as rotas de interface são descritas em `public/manus-routes.json`.

A interface preserva um visual editorial, elegante e profissional: tipografia contrastante, cartões leves, paleta violeta/azul/rosa e feedback imediato. A marca visível é **Educação é Mais**. O conteúdo inclui História, Geografia, Filosofia, Sociologia e Ensino Religioso, com quizzes, gamificação, timelines, escape room, tours e recursos de estudo.

A fonte oficial de conteúdo é o seed local. Scripts de seed MySQL foram convertidos em verificadores SQLite para não reintroduzir dependência de `DATABASE_URL` ou TiDB.
