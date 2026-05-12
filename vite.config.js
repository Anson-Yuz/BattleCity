import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  server: {
    port: 8080,
    open: false
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // 内联所有模块为一个文件
    rollupOptions: {
      input: './index.html',
      output: {
        // 单文件输出，所有JS内联
        inlineDynamicImports: true
      }
    },
    assetsDir: 'assets',
    cssCodeSplit: false
  },
  base: './'
});
