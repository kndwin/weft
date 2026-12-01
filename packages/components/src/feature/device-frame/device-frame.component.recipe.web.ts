import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as TokenLength from "@weft/design-system/token-length"
import * as Web from "@weft/engine-html-css/web"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DeviceFrameBaseRecipe } from "./device-frame.component.recipe.ts"

const centered = {
  left: Style.Length.Percent({ value: 50 }),
  transform: Web.TranslateX({ value: Style.Length.Percent({ value: -50 }) })
} as const

const phoneScreen = {
  overflowY: Style.Overflow.Auto,
  scrollbarWidth: Web.ScrollbarWidth.Thin
} as const

const phoneFrame = {
  width: TokenLength.makeCalc`${Tokens.Spacing({ value: 12 })} * 6.5`,
  height: TokenLength.makeCalc`${Tokens.Spacing({ value: 12 })} * 12`
} as const

export const DeviceFrameWebRecipe = Recipe.makeOverride(
  DeviceFrameBaseRecipe,
  Web.Target
)({
  base: {
    frame: { boxSizing: Web.BoxSizing.BorderBox, borderRadius: Tokens.Radius.Container },
    chrome: {
      borderBottomWidth: Tokens.Stroke.Border,
      borderBottomStyle: Style.BorderStyle.Solid,
      borderBottomColor: Tokens.Gray({ value: 6 })
    },
    dot: { borderRadius: Tokens.Radius.Full },
    address: { borderRadius: Tokens.Radius.Full },
    notch: { ...centered, zIndex: Web.ZIndex({ value: 1 }), borderRadius: Tokens.Radius.Full },
    bar: { borderRadius: Tokens.Radius.Full }
  },
  variants: {
    device: {
      ios: {
        frame: {
          ...phoneFrame,
          borderWidth: Tokens.Spacing({ value: 2 }),
          borderRadius: TokenLength.makeCalc`${Tokens.Spacing({ value: 12 })} - ${Tokens.Spacing({ value: 1 })}`
        },
        notch: { width: TokenLength.makeCalc`${Tokens.Spacing({ value: 12 })} * 1.75` },
        screen: phoneScreen,
        bar: { width: TokenLength.makeCalc`${Tokens.Spacing({ value: 12 })} * 2` }
      },
      android: {
        frame: {
          ...phoneFrame,
          borderWidth: TokenLength.makeCalc`${Tokens.Spacing({ value: 1 })} * 1.5`,
          borderRadius: TokenLength.makeCalc`${Tokens.Spacing({ value: 6 })} + ${Tokens.Spacing({ value: 1 })}`
        },
        screen: phoneScreen,
        bar: {
          width: TokenLength.makeCalc`${Tokens.Spacing({ value: 12 })} * 1.5`,
          height: TokenLength.makeCalc`${Tokens.Spacing({ value: 1 })} * 0.75`
        }
      }
    }
  }
})
