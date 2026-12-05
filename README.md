# UH Sugar Land Student Center

A simple, responsive student center website with FAQs and an in-memory room booking demo.

## Run the app

From the project root, install the dependencies and start the Express server:

```bash
npm install
npm start
```

Open [http://localhost:8080](http://localhost:8080) in a browser. The room list, availability checks, and booking submissions are served by the backend. Reservations are stored in memory and reset when the server restarts.

## Project structure

```text
frontend/
└── index.html   Homepage, FAQs, room booking form, styles, and client-side JavaScript
backend/
└── app.js       Express server and room booking API
package.json
```
