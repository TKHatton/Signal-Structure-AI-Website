import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  resolve: { alias: { '@': path.resolve(__dirname) } },
  // tsconfig keeps JSX for Next, so tests that load a page need it compiled here.
  esbuild: { jsx: 'automatic' },
  test: { include: ['tests/**/*.test.ts'] },
});
