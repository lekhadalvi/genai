const fs = require("fs")
const path = require("path")
const http = require("http")
const https = require("https")
const connectDB = require("./src/config/database")
const app = require("./src/app")
require('dotenv').config()
const {
  resume,
  jobDescription,
  selfDescription,
} = require("./src/services/temp");

connectDB()

const PORT = process.env.PORT

// Resolve the local TLS cert/key. On Render (and other PaaS) TLS is terminated
// at the platform edge, so we only serve HTTPS ourselves when the certs exist
// and HTTPS hasn't been explicitly disabled.
const keyPath = process.env.SSL_KEY_PATH || path.join(__dirname, "..", "certs", "localhost-key.pem")
const certPath = process.env.SSL_CERT_PATH || path.join(__dirname, "..", "certs", "localhost-cert.pem")
const httpsEnabled =
  process.env.USE_HTTPS !== "false" && fs.existsSync(keyPath) && fs.existsSync(certPath)

if (httpsEnabled) {
  const credentials = {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath),
  }
  https.createServer(credentials, app).listen(PORT, () => {
    console.log(`server running on https://localhost:${PORT}`)
  })
} else {
  http.createServer(app).listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT} (TLS terminated upstream)`)
  })
}