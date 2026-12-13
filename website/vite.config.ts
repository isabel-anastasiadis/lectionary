import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // Same output folder as Create React App used, so hosting settings keep working.
  // The readings data is one large file, so the bundle is expected to be big.
  build: { outDir: "build", chunkSizeWarningLimit: 1000 },
});
