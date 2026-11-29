import type { Platform } from "../../platform/config/config.schema.ts"

export const platformSuffixes = { web: "", terminal: "-tui", native: "-native" } satisfies Record<Platform, string>

export const platformPackages = {
  web: [],
  terminal: ["@effect/ui-opentui", "@opentui/core", "@weft/engine-tui", "@weft/theme-shadcn"],
  native: ["@effect/ui-native", "react-native", "@weft/engine-native"]
} satisfies Record<Platform, ReadonlyArray<string>>
