import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Default `npm run build` outputs an offline single-file bundle (dist/index.html).
// Production web hosting can run `npm run build:web` for cached, lazy-loaded hashed assets.
export default defineConfig(({ mode }) => {
  const isWeb = mode === 'web'
  return {
    plugins: isWeb ? [] : [viteSingleFile()],
    base: isWeb ? '/' : './',
    build: {
      outDir: isWeb ? 'dist-web' : 'dist',
      assetsInlineLimit: isWeb ? 4096 : 5000000
    }
  }
})
