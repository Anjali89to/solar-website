import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // Important for relative paths (when deployed in subfolders)
  build: {
    outDir: 'dist', // default, you can change it if needed
  },
});
