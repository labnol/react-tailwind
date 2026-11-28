import tailwindcssPlugin from '@tailwindcss/vite';
import viteReactPlugin from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
  build: { reportCompressedSize: false },
  plugins: [tailwindcssPlugin(), viteReactPlugin(), process.env.INLINE ? viteSingleFile() : null].filter(Boolean),
  // Reads the path aliases (@components/...) from tsconfig.json
  resolve: { tsconfigPaths: true },
});
