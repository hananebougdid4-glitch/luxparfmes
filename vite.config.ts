import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const path = id.replace(/\\/g, "/");
          if (path.includes("/node_modules/three/")) return "three-vendor";
          if (path.includes("/node_modules/@react-three/drei/")) return "drei-vendor";
          if (path.includes("/node_modules/@react-three/fiber/")) return "fiber-vendor";
        },
      },
    },
  },
  server: {
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
