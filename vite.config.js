import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' membolehkan hasil build dihoskan di mana-mana folder.
export default defineConfig({ base: './', plugins: [react()] });
