import { build } from 'vite-plus/pack';

await build({
  config: false,
  entry: ['src/**/*.ts'],
  root: '.',
  outDir: 'dist/types',
  tsconfig: 'tsconfig.build.json',
  dts: { generator: 'tsrs', dtsOnly: true },
  unbundle: true,
  outExtensions: () => ({ dts: '.d.ts' }),
});
