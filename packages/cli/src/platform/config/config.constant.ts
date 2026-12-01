import type { Platform, Renderer } from "./config.schema.ts"

export const configFile = "weft.config.ts"

export const defaultUi = "src/components/ui"

export const defaultPlatforms: ReadonlyArray<Platform> = ["web"]

export const defaultRenderer: Renderer = "effect-ui"

export const defaultThemes = "src"

export const defaultLoomInclude: ReadonlyArray<string> = ["src/**/*.loom.ts", "src/**/*.loom.tsx"]
