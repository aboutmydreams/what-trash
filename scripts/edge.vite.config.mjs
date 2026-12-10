import { defineConfig } from 'vite';
export default defineConfig({
  publicDir: false,
  build: {
    outDir:'dist/server',
    emptyOutDir:true,
    minify:false,
    target:'es2022',
    lib:{entry:'dist/worker-entry.mjs',formats:['es'],fileName:()=> 'index.js'},
    rollupOptions:{output:{inlineDynamicImports:true}},
  },
});
