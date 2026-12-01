import type { Platform, Renderer } from "../../platform/config/config.schema.ts"

export const variants: ReadonlyArray<{
  readonly suffix: string
  readonly renderer: Renderer
  readonly platform: Platform
}> = [
  { suffix: "-react-tui", renderer: "react", platform: "terminal" },
  { suffix: "-react-native", renderer: "react", platform: "native" },
  { suffix: "-react", renderer: "react", platform: "web" },
  { suffix: "-tui", renderer: "effect-ui", platform: "terminal" },
  { suffix: "-native", renderer: "effect-ui", platform: "native" }
]

export const platformPackages = {
  "effect-ui": {
    web: [],
    terminal: ["@effect/ui-opentui", "@opentui/core", "@weft/engine-tui", "@weft/theme-shadcn"],
    native: ["@effect/ui-native", "react-native", "@weft/engine-native"]
  },
  react: {
    web: [],
    terminal: ["@opentui/react", "@opentui/core", "@weft/engine-tui", "@weft/theme-shadcn"],
    native: ["react-native", "@weft/engine-native"]
  }
} satisfies Record<Renderer, Record<Platform, ReadonlyArray<string>>>
