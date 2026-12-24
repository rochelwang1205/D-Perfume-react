import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * GitHub Pages 找不到檔案時會回傳 404.html。
 * 讓它和 index.html 相同，直接打開或重新整理 /product 這類網址時，才能交給 React Router 處理。
 */
const spaFallback = () => {
  let outDir
  return {
    name: 'spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

export default defineConfig({
  plugins: [react(), spaFallback()],
  base: '/D-Perfume-react/',
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
})
