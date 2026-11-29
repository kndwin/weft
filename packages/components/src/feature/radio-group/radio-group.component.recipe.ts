import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { OrientationSchema } from "../../platform/scale/scales.schema.ts"
import { RadioGroupParts } from "./radio-group.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const RadioGroupBaseRecipe = Recipe.make(RadioGroupParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      gap: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" })
    },
    item: { display: Style.Display.InlineFlex, alignItems: Style.Align.Center, gap: Tokens.Spacing({ value: 2 }) },
    radio: {
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size({ value: "check" }),
      height: Tokens.Size({ value: "check" }),
      padding: Style.Length.Zero,
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { borderColor: Tokens.Colors({ value: "fgMuted" }) },
        checked: { borderColor: Tokens.Colors({ value: "accent" }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    indicator: { background: Tokens.Colors({ value: "accent" }) }
  },
  variants: {
    orientation: Variant.make(
      OrientationSchema,
      {
        horizontal: { root: { flexDirection: Style.FlexDirection.Row, flexWrap: Style.FlexWrap.Wrap } },
        vertical: { root: { flexDirection: Style.FlexDirection.Column } }
      },
      { default: "vertical" }
    )
  }
})
