/**
 * @file server.js
 * @description HTTP server entry point. Imports the configured Express
 * application from `src/app.js` and starts listening for incoming requests.
 * Run this file to boot the backend (e.g. `node server.js` or `nodemon`).
 * @module server
 */

const app = require("./src/app");

/**
 * Port the server listens on.
 * @constant {number}
 */
const PORT = process.env.PORT || 3000;

/**
 * Start the HTTP server and begin accepting connections on PORT.
 */
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
