# Requisitos — Educação é Mais

- Plataforma educacional de Humanidades para História, Geografia, Filosofia, Sociologia e Ensino Religioso.
- Quizzes interativos de múltipla escolha, com cinco questões por quiz, pontuação, níveis, badges, ranking global, desafios diários e streaks.
- Feedback educativo imediato após respostas, incluindo explicação, alternativa escolhida e resposta correta.
- Recursos multimídia e interativos: timelines clicáveis, escape rooms virtuais, tours virtuais e materiais para download.
- Ações devem ter destino funcional; submissões incompletas, duplicadas ou não autorizadas devem ser rejeitadas.
- Nome visível da aplicação: `Educação é Mais`.
- Dados persistidos internamente em SQLite local; nenhuma operação da aplicação deve depender de MySQL, TiDB ou chave de banco no bundle do cliente.
- Preview deve servir todas as rotas declaradas em `public/manus-routes.json` e a aplicação deve passar `pnpm check`, testes e build.
