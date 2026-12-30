import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
// GitHub Pages melayani situs proyek di bawah /otw-menteri/.
export default defineConfig({ site: 'https://arroziqi.github.io', base: '/otw-menteri', integrations: [react()] });
