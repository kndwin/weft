import { CodeBlockNative } from "@weft/components/code-block-native"
import { CodeBlockTui } from "@weft/components/code-block-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "code-block",
  layout: "column",
  showcase: [
    {
      title: "save.ts",
      lineNumbers: true,
      marks: { 3: "highlighted" },
      code: `// Save the draft
const saved = await save(draft, { retries: 3 })
export const Status = "saved"`
    },
    { code: "pnpm add @weft/components # then import a theme", language: "shell", size: "1", copied: true }
  ],
  tui: {
    component: "CodeBlockTui",
    module: "code-block-tui",
    render: (h, look, props) => CodeBlockTui(h, look as never, props as never)
  },
  native: {
    component: "CodeBlockNative",
    module: "code-block-native",
    render: (h, look, props) => CodeBlockNative(h, look as never, props as never)
  }
}
