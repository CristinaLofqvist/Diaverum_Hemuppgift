import react from '@vitejs/plugin-react'
import { existsSync, readFileSync } from 'node:fs'
import { Agent } from 'node:https'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => {
  const certificatePath = fileURLToPath(new URL('./.https/localhost.pem', import.meta.url))
  const keyPath = fileURLToPath(new URL('./.https/localhost.key', import.meta.url))
  let https

  if (command === 'serve') {
    if (!existsSync(certificatePath) || !existsSync(keyPath)) {
      throw new Error('Development HTTPS certificate is missing. See the HTTPS setup in the root README.md.')
    }

    https = { cert: readFileSync(certificatePath), key: readFileSync(keyPath) }
  }

  return {
    plugins: [react()],
    resolve: {
      alias: [
        { find: /^@mui\/styled-engine(?=\/|$)/, replacement: '@mui/styled-engine-sc' },
      ],
    },
    server: {
      https,
      proxy: {
        '/api/labresults': {
          target: 'https://localhost:7150',
          agent: https ? new Agent({ ca: https.cert }) : undefined,
        },
      },
    },
  }
})
