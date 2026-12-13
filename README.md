# 🎓 Educação é o Futuro — Portal Educacional Interativo

O **Educação é o Futuro** é uma plataforma educacional de ponta desenvolvida com **React** e **Tailwind CSS**, integrada a uma **IA gratuita via Puter.js**. O portal oferece uma experiência de aprendizagem personalizada com foco em Ciências Humanas (História, Geografia, Sociologia e Filosofia).

---

## 🚀 Funcionalidades Principais

### 👨‍🎓 Para o Aluno
- **EducaBot (IA):** Assistente virtual para tirar dúvidas específicas, resumir textos e traduzir conteúdos acadêmicos.
- **Biblioteca Multimídia:** Acesso a PDFs, Vídeo Aulas, Exercícios e materiais focados no ENEM.
- **Quizzes Interativos:** Testes de conhecimento por disciplina com feedback imediato e gabarito.
- **Busca Inteligente:** Localização rápida de artigos e materiais por palavras-chave.
- **Acessibilidade:** Integração nativa com **VLibras** e suporte completo a **Modo Escuro**.

### 👨‍💼 Para o Gestor (Painel Administrativo)
- **Gestão de Conteúdo:** Publicação de novos artigos e materiais diretamente pelo navegador.
- **Upload de Arquivos Locais:** Sistema híbrido que permite postar arquivos (PDF, MP4, Imagens) do computador via conversão para Base64.
- **Modo Manutenção:** Controle de visibilidade do portal para atualizações de sistema.
- **Dashboard de Métricas:** Visualização rápida do total de artigos, questões e materiais ativos.
- **Editor de Quizzes:** Criação e exclusão dinâmica de perguntas e respostas.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend:** [React.js 19](https://react.dev/)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
- **Inteligência Artificial:** [Puter.js](https://js.puter.com/v2/) (Modelo: `gpt-5.4-nano`) — gratuito e sem necessidade de chave de API
- **Iconografia:** [Font Awesome 6](https://fontawesome.com/) & HeroIcons
- **Build/Execução:** [Vite](https://vite.dev/) (`vite.Educação é o Futuro.config.ts`)
- **Persistência:** LocalStorage & FileReader API (para simulação de upload de arquivos)

---

## ⚙️ Como Rodar a Aplicação

> O portal Educação é o Futuro é o protótipo que fica na **raiz** do repositório (`index.html`, `index.tsx`, `App.tsx`, `components/`, `services/`, `data/`). Ele roda com uma configuração própria do Vite (`vite.Educação é o Futuro.config.ts`), separada do app `client/` + `server/`.

### 1. Requisitos
- [Node.js](https://nodejs.org/) 20 ou superior.
- [pnpm](https://pnpm.io/) (o projeto usa `pnpm-lock.yaml`). Se não tiver, rode: `npm install -g pnpm`
- Conexão com a internet (Tailwind, Font Awesome, fontes e a IA são carregados por CDN).
- **Nenhuma chave de API é necessária**: a IA funciona pelo [Puter.js](https://js.puter.com/v2/), gratuito, já incluído no `index.html`.

### 2. Instalar as dependências
```bash
pnpm install
```
> Use **pnpm**. O comando `npm install` falha por um conflito de versões entre dependências (`@builder.io/vite-plugin-jsx-loc` e o Vite 7).

### 3. Iniciar em modo de desenvolvimento
```bash
pnpm run futuro:dev
```
Abra **http://localhost:5173** no navegador.

### 4. Gerar a versão de produção (opcional)
```bash
pnpm run futuro:build     # gera a pasta dist-educamais/
pnpm run futuro:preview   # testa a versão gerada localmente
```
A pasta `dist-educamais/` é estática e pode ser publicada em qualquer hospedagem (GitHub Pages, Netlify, Vercel etc.).

### 5. Usando a IA (EducaBot, resumos e tradução)
Na primeira vez que a IA for usada, o Puter.js pode abrir uma janela pedindo para entrar ou criar uma conta gratuita no Puter. É o modelo "o usuário usa a própria cota gratuita": você não paga nada e não precisa configurar chave. O modelo usado fica na constante `AI_MODEL` em `services/aiService.ts`.

### 6. Problemas comuns
| Problema | Solução |
| :--- | :--- |
| Tela em branco | Confira se está acessando `http://localhost:5173` e veja erros no console do navegador (F12). |
| Visual sem estilo | Sem internet, o Tailwind (CDN) não carrega. Conecte-se e recarregue. |
| IA não responde | Verifique a internet e se a janela de login do Puter não foi bloqueada pelo navegador (pop-ups). |
| Porta 5173 ocupada | O Vite escolhe outra porta; use o endereço mostrado no terminal. |

> **Atenção:** os comandos `pnpm dev`, `pnpm build` e `pnpm start` pertencem ao outro app do repositório (`client/` + `server/`, com Express, tRPC e SQLite), que hoje está incompleto (faltam `pages/`, `contexts/` e `main.tsx`) e **não roda**. Para o portal Educação é o Futuro, use sempre os scripts `Educação é o Futuro:*`.

---

## 🔑 Credenciais de Teste

Para acessar as funcionalidades de gestão, utilize as seguintes credenciais no portal:

| Perfil | E-mail | Senha |
| :--- | :--- | :--- |
| **Administrador** | `admin@portal.com` | `Mestre123!` |
| **Estudante** | `aluno@portal.com` | `Aluno123!` |

---

## 📁 Estrutura do Projeto

- `/components`: Componentes modulares da interface (Modais, Cards, Forms).
- `/services`: Lógica de integração com a IA (Puter.js).
- `/types`: Definições de interfaces TypeScript para consistência de dados.
- `/data`: Conjuntos de dados iniciais (Quizzes e Materiais).
- `/icons`: Biblioteca interna de ícones SVG.

---

## 📄 Licença

Este projeto é um protótipo educacional funcional. Sinta-se à vontade para expandir e adaptar conforme suas necessidades pedagógicas.

---
*Desenvolvido com foco em inovação na educação brasileira.*