import * as esbuild from 'esbuild';

await esbuild.build({
  entryPoints: ['src/main.js'],
  bundle: true,
  outfile: 'dist/bundle.js',
  format: 'esm',
  platform: 'browser',
  target: ['chrome80'],
  sourcemap: false,
  minify: false,
  splitting: false,
  absWorkingDir: '/Users/anson/Desktop/BattleCity2.0',
});

console.log('Bundle created: dist/bundle.js');