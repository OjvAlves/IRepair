import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// O plugin do Tailwind estava faltando aqui — sem ele, nenhuma classe
// Tailwind usada nos componentes tinha efeito nenhum (a tela renderizava
// sem estilo, mesmo com className="bg-blue-600" etc. escritos certinho).
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
