import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the build work on any host or sub-path (GitHub Pages, Netlify, Vercel, plain folder)
export default defineConfig({
  base: "./",
  plugins: [react()],
});
