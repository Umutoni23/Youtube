import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standard Vite React config keeps the dev server simple and avoids
// extra compiler tooling that isn't required for this project.
export default defineConfig({
  plugins: [react()],
});
