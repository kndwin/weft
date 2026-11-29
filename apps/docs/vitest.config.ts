import { makePlugin } from "@weft/engine-html-css/vite"
import { defineConfig } from "vitest/config"

export default defineConfig({
  define: { "import.meta.env.VITE_WEFT_RELEASE": JSON.stringify("main") },
  plugins: [
    makePlugin({ include: /\.(component\.recipe(\.[a-z]+)?|theme)\.ts$/, adapter: "@weft/engine-html-css/adapter" })
  ],
  test: { pool: "threads", fsModuleCache: false, include: ["src/**/*.test.ts", "test/**/*.test.ts"] }
})
