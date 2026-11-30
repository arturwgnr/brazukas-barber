import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The real photos live in ../imgs (project root), so the dev server
// must be allowed to read one level above the frontend folder.
export default defineConfig({
  plugins: [react()],
  server: {
    fs: { allow: ['..'] },
  },
});
