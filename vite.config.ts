import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  build:{
    rollupOptions:{
      input:{
        side_panel: "index.html",
        background: "src/background/index.ts",
        content: "src/content/index.js"
      },
      output:{
        entryFileNames: "[name].js"
      }
    },
    outDir:"dist"
  },
  plugins: [react()],
})


//the "output" and the "outDir" are used to specify the folder in which the background code will be saved
// and the name, when we run the build script. We make it under the dist because that is the folder that chrome reads.