import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

/* Two pages: the public landing page at "/" and the app itself at "/app/". */
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        landing: resolve(__dirname, "index.html"),
        app: resolve(__dirname, "app/index.html"),
        privacy: resolve(__dirname, "privacy/index.html"),
      },
    },
  },
});
