import { defineConfig } from "vite";

export default defineConfig({
  root: "./src",
  server: {
    proxy: {
      "/messages": "http://localhost:3000/",
    },
  },
});
