import * as ReactStyle from "@weft/engine-html-css/react-style"
import { GridSpanWebRecipe, GridWebRecipe } from "./grid.component.recipe.web.ts"

export const GridReact = ReactStyle.make(GridWebRecipe)("div")

export const GridSpanReact = ReactStyle.make(GridSpanWebRecipe)("div")
