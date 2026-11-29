import { makePlugin } from "@weft/engine-html-css/vite"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [
    makePlugin({ include: /\.(component\.recipe(\.[a-z]+)?|theme)\.ts$/, adapter: "@weft/engine-html-css/adapter" })
  ],
  test: { pool: "threads", fsModuleCache: false, include: ["test/**/*.test.ts", "src/**/*.test.ts"] }
})
