import { defineConfig } from "vitest/config";

export default defineConfig({
  server: { port: 5173, strictPort: true },
  test: {
    environment: "jsdom",
    globals: true,
    include: ["src/**/*.test.ts"],
    reporters: ["tree"],
    setupFiles: ["src/setupTests.ts"],
  },
  build: {
    rolldownOptions: {
      input: {
        menu: "index.html",
        basket: "basket.html",
      },
    },
  },
});