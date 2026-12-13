import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Configuração para rodar o portal EducaMais (protótipo da raiz do projeto:
// index.html, index.tsx, App.tsx, components/, services/, data/).
export default defineConfig({
  root: import.meta.dirname,
  plugins: [react()],
  server: { host: true, port: 5173 },
  build: { outDir: "dist-educamais", emptyOutDir: true },
});
