import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { CenterParts } from "./layout.parts.constant.ts"

export const CenterStyle = Recipe.make(CenterParts)({
  base: { root: { display: "grid", placeItems: "center", minWidth: 0 } },
  variants: { fill: Variant.makeFlag({ root: { width: "100%", height: "100%" } }) }
})
