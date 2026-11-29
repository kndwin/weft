import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Variant from "@weft/design-system/Variant"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DeviceFrameParts } from "./device-frame.parts.constant.ts"
import { DeviceSchema } from "./device-frame.schema.ts"

const phone = {
  frame: {
    alignSelf: Style.Align.Center,
    borderColor: Tokens.BlackA({ value: 12 })
  },
  chrome: { display: Style.Display.None },
  notch: { display: Style.Display.Block },
  status: { display: Style.Display.Flex },
  screen: { justifyContent: Style.Justify.Center, paddingInline: Tokens.Spacing({ value: 4 }) },
  bar: { display: Style.Display.Block },
  caption: { textAlign: Style.TextAlign.Center }
} as const

export const DeviceFrameBaseRecipe = Recipe.make(DeviceFrameParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      minWidth: Style.Length.Zero,
      margin: Style.Length.Zero
    },
    frame: {
      position: Style.Position.Relative,
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      overflow: Style.Overflow.Hidden,
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 })
    },
    chrome: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      paddingBlock: Tokens.Spacing({ value: 2 }),
      background: Tokens.Gray({ value: 2 })
    },
    dot: {
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Spacing({ value: 3 }),
      height: Tokens.Spacing({ value: 3 }),
      background: Tokens.Gray({ value: 7 })
    },
    address: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      minWidth: Style.Length.Zero,
      marginInline: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      paddingBlock: Tokens.Spacing({ value: 1 }),
      overflow: Style.Overflow.Hidden,
      whiteSpace: Style.WhiteSpace.NoWrap,
      textOverflow: Style.TextOverflow.Ellipsis,
      fontFamily: Tokens.Font.Mono,
      fontSize: Tokens.Text({ value: 1 }),
      color: Tokens.Gray({ value: 11 }),
      background: Tokens.Gray({ value: 1 })
    },
    notch: { display: Style.Display.None, position: Style.Position.Absolute, background: Tokens.BlackA({ value: 12 }) },
    status: {
      display: Style.Display.None,
      justifyContent: Style.Justify.Between,
      paddingInline: Tokens.Spacing({ value: 6 }),
      paddingTop: Tokens.Spacing({ value: 3 }),
      fontSize: Tokens.Text({ value: 1 }),
      fontWeight: Tokens.Weight.Semibold,
      color: Tokens.Gray({ value: 12 })
    },
    screen: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 3 }),
      flexGrow: Style.FlexFactor({ value: 1 }),
      minHeight: Style.Length.Zero,
      padding: Tokens.Spacing({ value: 6 })
    },
    bar: {
      display: Style.Display.None,
      alignSelf: Style.Align.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      height: Tokens.Spacing({ value: 1 }),
      marginBottom: Tokens.Spacing({ value: 2 }),
      background: Tokens.Gray({ value: 12 })
    },
    caption: { margin: Style.Length.Zero, fontSize: Tokens.Text({ value: 1 }), color: Tokens.Gray({ value: 11 }) }
  },
  variants: {
    device: Variant.make(
      DeviceSchema,
      {
        browser: {},
        terminal: {
          frame: { background: Tokens.BlackA({ value: 12 }), borderColor: Tokens.BlackA({ value: 12 }) },
          chrome: { background: Tokens.BlackA({ value: 12 }) },
          dot: { background: Tokens.Gray({ value: 9 }) },
          address: { background: Tokens.BlackA({ value: 1 }), color: Tokens.Gray({ value: 9 }) },
          screen: { padding: Tokens.Spacing({ value: 3 }) }
        },
        ios: {
          ...phone,
          notch: { ...phone.notch, top: Tokens.Spacing({ value: 2 }), height: Tokens.Spacing({ value: 6 }) }
        },
        android: {
          ...phone,
          notch: {
            ...phone.notch,
            top: Tokens.Spacing({ value: 3 }),
            height: Tokens.Spacing({ value: 3 }),
            width: Tokens.Spacing({ value: 3 })
          }
        }
      },
      { default: "browser" }
    )
  }
})
