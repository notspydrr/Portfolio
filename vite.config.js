import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative asset URLs work both at the domain root and in a GitHub repo subdirectory.
  base: "./",
  build: {
    assetsDir: "assets",
    sourcemap: false,
  },
});
