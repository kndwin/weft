import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    title: "vite build",
    tone: "destructive",
    language: "plain",
    wrap: true,
    code: `InvalidTokensError: Theme "astryx" (dark) has invalid token values:
expected #hex, rgb(), hsl() or oklch()
  at ["Accent"]["9"]
    at make (packages/design-system/src/theme/theme.make.ts)`
  }
]
