import * as EffectStyle from "@weft/engine-html-css/EffectStyle"
import {
  LayoutContentWebRecipe,
  LayoutFooterWebRecipe,
  LayoutHeaderWebRecipe,
  LayoutPanelWebRecipe,
  LayoutSlotWebRecipe,
  LayoutWebRecipe
} from "./layout.component.recipe.web.ts"

export const Layout = EffectStyle.make(LayoutWebRecipe)
export const LayoutHeader = EffectStyle.make(LayoutHeaderWebRecipe)
export const LayoutPanel = EffectStyle.make(LayoutPanelWebRecipe)
export const LayoutContent = EffectStyle.make(LayoutContentWebRecipe)
export const LayoutFooter = EffectStyle.make(LayoutFooterWebRecipe)
export const LayoutSlot = EffectStyle.make(LayoutSlotWebRecipe)
