// tsup.config.ts
import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],          // your barrel file exporting all components
  format: ['cjs', 'esm'],
  dts: true,                        // generates .d.ts
  sourcemap: true,
  clean: true,
  minify: true,
  splitting: false,                 // keep it simple for lib
})