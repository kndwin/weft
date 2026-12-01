import * as ReactStyle from "@weft/engine-html-css/react-style"
import {
  LayoutContentWebRecipe,
  LayoutFooterWebRecipe,
  LayoutHeaderWebRecipe,
  LayoutPanelWebRecipe,
  LayoutSlotWebRecipe,
  LayoutWebRecipe
} from "./layout.component.recipe.web.ts"

export const LayoutReact = ReactStyle.make(LayoutWebRecipe)("div")

export const LayoutHeaderReact = ReactStyle.make(LayoutHeaderWebRecipe)("header")

export const LayoutPanelReact = ReactStyle.make(LayoutPanelWebRecipe)("aside")

export const LayoutContentReact = ReactStyle.make(LayoutContentWebRecipe)("main")

export const LayoutFooterReact = ReactStyle.make(LayoutFooterWebRecipe)("footer")

export const LayoutSlotReact = ReactStyle.make(LayoutSlotWebRecipe)("div")
