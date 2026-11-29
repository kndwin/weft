import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    title: "Save.ts",
    code: `import { Button } from "@weft/components/button"

Button(h, { tone: "primary", onPress: Msg.Saved(), children: "Save" })`
  }
]
