const path = require('path')
const { defineConfig } = require('vite')
const react = require('@vitejs/plugin-react').default
const tailwindcss = require('@tailwindcss/vite').default

module.exports = defineConfig({
  root: __dirname,
  base: './',
  plugins: [tailwindcss(), react()],
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true
  }
})
