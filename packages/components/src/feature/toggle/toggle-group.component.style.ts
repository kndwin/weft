import * as Recipe from "@weft/design-system/Recipe"
import { Colors, Radius, Spacing, Stroke } from "../../platform/token/contract.token.ts"
import { ToggleGroupParts } from "./toggle-group.parts.constant.ts"

export const ToggleGroupStyle = Recipe.make(ToggleGroupParts)({
  base: {
    root: {
      display: "inline-flex",
      gap: Spacing[1],
      padding: Spacing[1],
      background: Colors.surface,
      borderWidth: Stroke.border,
      borderStyle: "solid",
      borderColor: Colors.border,
      borderRadius: Radius.control,
      states: { vertical: { flexDirection: "column" }, disabled: { opacity: 0.6 } }
    }
  }
})
