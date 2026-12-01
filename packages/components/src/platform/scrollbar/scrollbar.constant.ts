import * as TokenColor from "@weft/design-system/token-color"
import * as Web from "@weft/engine-html-css/web"
import * as Tokens from "../token/contract.token.ts"

export const themedScrollbar = {
  scrollbarWidth: Web.ScrollbarWidth.Thin,
  scrollbarColor: Web.ScrollbarColor({
    thumb: Tokens.Gray({ value: 7 }),
    track: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 })
  })
} as const
