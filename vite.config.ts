import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: true, // better than "::"
    port: 8080,
    open: true, // auto open browser
    strictPort: true,
    hmr: {
      overlay: true,
    },
  },

  plugins: [
    react({
      jsxImportSource: "react",
    }),
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    outDir: "dist",
    sourcemap: mode === "development",
    minify: "esbuild",
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
        },
      },
    },
  },

  preview: {
    port: 8080,
    open: true,
  },

  optimizeDeps: {
    include: ["react", "react-dom"],
  },
}));