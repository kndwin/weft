import * as EffectUIStyle from "@weft/engine-html-css/effect-ui-style"
import {
  LayoutContentWebRecipe,
  LayoutFooterWebRecipe,
  LayoutHeaderWebRecipe,
  LayoutPanelWebRecipe,
  LayoutSlotWebRecipe,
  LayoutWebRecipe
} from "./layout.component.recipe.web.ts"

export const Layout = EffectUIStyle.make(LayoutWebRecipe)
export const LayoutHeader = EffectUIStyle.make(LayoutHeaderWebRecipe)
export const LayoutPanel = EffectUIStyle.make(LayoutPanelWebRecipe)
export const LayoutContent = EffectUIStyle.make(LayoutContentWebRecipe)
export const LayoutFooter = EffectUIStyle.make(LayoutFooterWebRecipe)
export const LayoutSlot = EffectUIStyle.make(LayoutSlotWebRecipe)
