# 🎓 EducaMais — Portal Educacional Interativo

O **EducaMais** é uma plataforma educacional de ponta desenvolvida com **React** e **Tailwind CSS**, integrada à **API Gemini do Google**. O portal oferece uma experiência de aprendizagem personalizada com foco em Ciências Humanas (História, Geografia, Sociologia e Filosofia).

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
- **Inteligência Artificial:** [@google/genai](https://ai.google.dev/) (Modelo: `gemini-3-flash-preview`)
- **Iconografia:** [Font Awesome 6](https://fontawesome.com/) & HeroIcons
- **Persistência:** LocalStorage & FileReader API (para simulação de upload de arquivos)

---

## ⚙️ Configuração e Instalação

### 1. Requisitos
- Node.js instalado.
- Uma chave de API do Google Gemini (obtenha em [AI Studio](https://aistudio.google.com/)).

### 2. Variáveis de Ambiente
O projeto utiliza a variável de ambiente `process.env.API_KEY` para as funções de IA. Certifique-se de que ela está configurada no seu ambiente de execução.

### 3. Execução
```bash
# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm start
```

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
- `/services`: Lógica de integração com a API Gemini.
- `/types`: Definições de interfaces TypeScript para consistência de dados.
- `/data`: Conjuntos de dados iniciais (Quizzes e Materiais).
- `/icons`: Biblioteca interna de ícones SVG.

---

## 📄 Licença

Este projeto é um protótipo educacional funcional. Sinta-se à vontade para expandir e adaptar conforme suas necessidades pedagógicas.

---
*Desenvolvido com foco em inovação na educação brasileira.*