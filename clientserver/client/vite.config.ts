import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/books": "http://localhost:3001",
      "/readers": "http://localhost:3001",
      "/health": "http://localhost:3001",
    },
  },
});
