export const effectVersion = "4.1.6"

export const effectUiCommit = "3fa1e84"

export const effectUiBase = "https://pkg.pr.new/Effect-TS/ui/@effect"

export const weftBase = "https://pkg.pr.new/kndwin/weft/@weft"

export const reactPackages = ["react@^19.2", "react-dom@^19.2", "@base-ui/react@^1.9"]

export const reactTypes = ["@types/react@^19", "@types/react-dom@^19"]

export const viteConfig = `import { makePlugin } from "@weft/vite"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [makePlugin()]
})
`

export const tsconfig = `{
  "compilerOptions": {
    "target": "ES2023",
    "module": "Preserve",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "noEmit": true,
    "strict": true,
    "exactOptionalPropertyTypes": true,
    "skipLibCheck": true,
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "types": ["vite/client"],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src", "vite.config.ts", "weft.config.ts"]
}
`

export const weftConfig = `import * as WeftConfig from "@weft/cli/weft-config"

export default WeftConfig.make({
  paths: { ui: "src/components/ui", themes: "src" },
  platforms: ["web"]
})
`
