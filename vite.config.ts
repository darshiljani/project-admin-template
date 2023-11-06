import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tsconfigPaths()],
    server: {
      hmr: { port: 51740 },
      host: '0.0.0.0',
      port: 5174,
      watch: {
        // If you use docker desktop for windows or WSL2, please uncomment.
        // usePolling: true
      },
    },
    define: {
      // Workaround for environment variable set to import.meta.env in vite but not readable in Storybook or Jest
      'process.env.API_URL': JSON.stringify(env.API_URL),
    },
  }
})