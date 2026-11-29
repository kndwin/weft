import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { CodeBlockParts } from "./code-block.parts.constant.ts"
import { CodeToneSchema, ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const CodeBlockBaseRecipe = Recipe.make(CodeBlockParts)({
  base: {
    root: {
      position: Style.Position.Relative,
      overflow: Style.Overflow.Hidden,
      background: Tokens.Code({ value: "surface" }),
      color: Tokens.Code({ value: "fg" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Code({ value: "border" })
    },
    header: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 4 }),
      paddingBlock: Tokens.Spacing({ value: 1 })
    },
    title: {
      minWidth: Style.Length.Zero,
      overflow: Style.Overflow.Hidden,
      textOverflow: Style.TextOverflow.Ellipsis,
      whiteSpace: Style.WhiteSpace.NoWrap,
      fontFamily: Tokens.Font({ value: "mono" }),
      fontSize: Tokens.Text({ value: 1 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Code({ value: "muted" })
    },
    copy: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size({ value: "control1" }),
      height: Tokens.Size({ value: "control1" }),
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Code({ value: "fg" }), percent: 0 }),
      color: Tokens.Code({ value: "muted" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: {
          background: TokenColor.makeAlpha({ color: Tokens.Code({ value: "fg" }), percent: 8 }),
          color: Tokens.Code({ value: "fg" })
        },
        copied: { color: Tokens.Code({ value: "fg" }) },
        floating: {
          position: Style.Position.Absolute,
          top: Tokens.Spacing({ value: 2 }),
          right: Tokens.Spacing({ value: 2 }),
          background: Tokens.Code({ value: "surface" })
        }
      }
    },
    content: {
      margin: Style.Length.Zero,
      overflow: Style.Overflow.Auto,
      paddingBlock: Tokens.Spacing({ value: 4 }),
      fontFamily: Tokens.Font({ value: "mono" }),
      lineHeight: Style.LineHeight({ value: 1.7 }),
      whiteSpace: Style.WhiteSpace.Pre,
      states: { wrap: { whiteSpace: Style.WhiteSpace.PreWrap }, collapsed: { overflow: Style.Overflow.Hidden } }
    },
    expand: {
      position: Style.Position.Absolute,
      bottom: Style.Length.Zero,
      display: Style.Display.Flex,
      alignItems: Style.Align.End,
      justifyContent: Style.Justify.Center,
      height: Tokens.Size({ value: "header" }),
      paddingBottom: Tokens.Spacing({ value: 3 })
    },
    expandButton: {
      height: Tokens.Size({ value: "control1" }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Code({ value: "fg" }),
      background: Tokens.Code({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Code({ value: "border" }),
      states: { hover: { borderColor: Tokens.Code({ value: "muted" }) } }
    },
    line: {
      display: Style.Display.Block,
      paddingInline: Tokens.Spacing({ value: 4 }),
      states: {
        highlighted: { background: Tokens.Code({ value: "lineHighlighted" }) },
        added: { background: Tokens.Code({ value: "lineAdded" }) },
        removed: { background: Tokens.Code({ value: "lineRemoved" }) }
      }
    },
    lineNumber: {
      minWidth: Tokens.Spacing({ value: 6 }),
      marginRight: Tokens.Spacing({ value: 4 }),
      textAlign: Style.TextAlign.Right,
      color: Tokens.Code({ value: "muted" })
    },
    token: {
      states: {
        comment: { color: Tokens.Syntax({ value: "comment" }), fontStyle: Style.FontStyle.Italic },
        string: { color: Tokens.Syntax({ value: "string" }) },
        keyword: { color: Tokens.Syntax({ value: "keyword" }) },
        number: { color: Tokens.Syntax({ value: "number" }) },
        type: { color: Tokens.Syntax({ value: "type" }) },
        call: { color: Tokens.Syntax({ value: "call" }) }
      }
    }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      {
        1: {
          content: { fontSize: Tokens.Text({ value: 1 }), paddingBlock: Tokens.Spacing({ value: 3 }) },
          line: { paddingInline: Tokens.Spacing({ value: 3 }) }
        },
        2: { content: { fontSize: Tokens.Text({ value: "code" }) } }
      },
      { default: "2" }
    ),
    tone: Variant.make(
      CodeToneSchema,
      {
        default: {},
        destructive: {
          root: { borderColor: Tokens.Colors({ value: "danger" }) },
          title: { color: Tokens.Colors({ value: "danger" }) }
        }
      },
      { default: "default" }
    )
  }
})
