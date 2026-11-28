import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import { TextStyle } from "./text.component.style.ts"

export const TextTuiStyle = Recipe.makeOverride(TextStyle, Tui.Target)({})
