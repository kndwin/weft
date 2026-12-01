import * as Recipe from "@weft/design-system/recipe"
import * as Variant from "@weft/design-system/variant"
import { CenterParts } from "./layout.parts.constant.ts"
import * as Style from "@weft/design-system/style"

export const CenterBaseRecipe = Recipe.make(CenterParts)({
  base: { root: { minWidth: Style.Length.Zero } },
  variants: { fill: Variant.makeFlag({ root: { width: Style.Length.Fill, height: Style.Length.Fill } }) }
})
