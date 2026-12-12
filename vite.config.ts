import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';
import content from './project.site.json';
import { validateProject } from './src/types';
const project = validateProject(content);
function metadata(): Plugin {
  return {
    name: 'project-metadata',
    transformIndexHtml(html: string): string {
      const escape = (s: string): string =>
        s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
      return html
        .replace(
          '<title>Helms AI project</title>',
          () => '<title>' + escape(project.name) + ' · Helms AI</title>',
        )
        .replace('Project overview, quickstart and resources.', () => escape(project.summary));
    },
  };
}
export default defineConfig({
  base: './',
  plugins: [react(), metadata()],
  test: { environment: 'jsdom', globals: true, setupFiles: ['./src/test-setup.ts'] },
});
