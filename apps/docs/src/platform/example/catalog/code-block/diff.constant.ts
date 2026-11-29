import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    title: "tokens.ts",
    marks: { 4: "removed", 5: "added", 6: "added" },
    code: `export const Tokens = {
  Gray,
  Accent,
- Brand,
+ Danger,
+ BlackA
}`
  }
]
