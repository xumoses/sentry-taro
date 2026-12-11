import { defineConfig } from 'vite-plus';
import { lint } from './config/lint.ts';
import { pack } from './config/pack.ts';

export default defineConfig({
  fmt: {
    singleQuote: true,
    sortPackageJson: false,
    ignorePatterns: [
      '**/dist/**',
      '**/node_modules/**',
      '.artifacts/**',
      'website/.vitepress/cache/**',
      'pnpm-lock.yaml',
      'THIRD_PARTY_NOTICES',
    ],
  },
  lint,
  test: {
    projects: [
      'test/sdk/vitest.config.ts',
      'test/replay/vitest.config.ts',
      'test/taro-plugin/vitest.config.ts',
      'test/invariants/vitest.config.ts',
    ],
    coverage: {
      provider: 'v8',
      // Filtered test projects live under test/, outside the SDK source tree.
      allowExternal: true,
      include: ['**/src/**/*.ts'],
      exclude: ['**/*.d.ts', '**/src/index.ts'],
      reportsDirectory: 'coverage',
      reporter: ['text', 'lcov', 'html'],
    },
  },
  pack,
});
