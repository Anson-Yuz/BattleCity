import * as esbuild from 'esbuild';

// Bundle without module format - creates IIFE-style code
const result = await esbuild.build({
  entryPoints: ['src/main.js'],
  bundle: true,
  outfile: 'dist/game.js',
  format: 'iife',
  platform: 'browser',
  target: ['chrome80'],
  sourcemap: false,
  minify: false,
  bundle: true,
  write: true,
});

console.log('Game bundle created: dist/game.js');