# Codesmith Messenger

Backend: Deno, Fastify, and Deno KV

Frontend: HTML, CSS & JavaScript 😇

## Getting Started

Running this application requires that [Deno](https://deno.com/) be installed in your local development evironment. Follow the instructions at https://deno.com/ for installation.

Once Deno is installed, open up your terminal and run the following commands in order to start the application.

```bash
deno install
deno task start
```

With the server running, your application will available locally at http://localhost:3000! Navigate there in your browser to test the app, and view the frontend code in `src/`. NOTE: Any updates to the source code won't be reflected in the browser until after the server is restarted (unless using the development server detailed below). To restart the server, first stop the current process using `Ctrl+C` then restart the server with `deno task start`.

## Development

A Vite development server has also been configured for easy local development with hot reloading. In addition to the above commands, run Vite using `deno task dev` to start the development server. NOTE: The dev server is limited to serving files in `src/` (available at http://localhost:5173). The Fastify server found in `main.ts` must also be running for the application to fully function.
