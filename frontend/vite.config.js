import { defineConfig } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Serve the dev server over HTTPS when the local self-signed certs are present.
const keyPath = path.resolve(__dirname, '../certs/localhost-key.pem')
const certPath = path.resolve(__dirname, '../certs/localhost-cert.pem')
const https =
  fs.existsSync(keyPath) && fs.existsSync(certPath)
    ? { key: fs.readFileSync(keyPath), cert: fs.readFileSync(certPath) }
    : undefined

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    https,
  },
})
