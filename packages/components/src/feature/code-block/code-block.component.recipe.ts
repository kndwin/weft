import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { CodeBlockParts } from "./code-block.parts.constant.ts"
import { CodeToneSchema, ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const CodeBlockRecipe = Recipe.make(CodeBlockParts)({
  base: {
    root: {
      position: Style.Position.Relative,
      overflow: Style.Overflow.Hidden,
      background: Tokens.Code("surface"),
      color: Tokens.Code("fg"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Code("border")
    },
    header: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing(2),
      paddingInline: Tokens.Spacing(4),
      paddingBlock: Tokens.Spacing(1)
    },
    title: {
      minWidth: Style.Length.Zero,
      overflow: Style.Overflow.Hidden,
      textOverflow: Style.TextOverflow.Ellipsis,
      whiteSpace: Style.WhiteSpace.NoWrap,
      fontFamily: Tokens.Font("mono"),
      fontSize: Tokens.Text(1),
      fontWeight: Tokens.Weight("medium"),
      color: Tokens.Code("muted")
    },
    copy: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size("control1"),
      height: Tokens.Size("control1"),
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha(Tokens.Code("fg"), 0),
      color: Tokens.Code("muted"),
      transitionDuration: Tokens.Motion("fast"),
      states: {
        hover: { background: TokenColor.makeAlpha(Tokens.Code("fg"), 8), color: Tokens.Code("fg") },
        copied: { color: Tokens.Code("fg") },
        floating: {
          position: Style.Position.Absolute,
          top: Tokens.Spacing(2),
          right: Tokens.Spacing(2),
          background: Tokens.Code("surface")
        }
      }
    },
    content: {
      margin: Style.Length.Zero,
      overflow: Style.Overflow.Auto,
      paddingBlock: Tokens.Spacing(4),
      fontFamily: Tokens.Font("mono"),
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
      height: Tokens.Size("header"),
      paddingBottom: Tokens.Spacing(3)
    },
    expandButton: {
      height: Tokens.Size("control1"),
      paddingInline: Tokens.Spacing(3),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      fontWeight: Tokens.Weight("medium"),
      color: Tokens.Code("fg"),
      background: Tokens.Code("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Code("border"),
      states: { hover: { borderColor: Tokens.Code("muted") } }
    },
    line: {
      display: Style.Display.Block,
      paddingInline: Tokens.Spacing(4),
      states: {
        highlighted: { background: Tokens.Code("lineHighlighted") },
        added: { background: Tokens.Code("lineAdded") },
        removed: { background: Tokens.Code("lineRemoved") }
      }
    },
    lineNumber: {
      minWidth: Tokens.Spacing(6),
      marginRight: Tokens.Spacing(4),
      textAlign: Style.TextAlign.Right,
      color: Tokens.Code("muted")
    },
    token: {
      states: {
        comment: { color: Tokens.Syntax("comment"), fontStyle: Style.FontStyle.Italic },
        string: { color: Tokens.Syntax("string") },
        keyword: { color: Tokens.Syntax("keyword") },
        number: { color: Tokens.Syntax("number") },
        type: { color: Tokens.Syntax("type") },
        call: { color: Tokens.Syntax("call") }
      }
    }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      {
        1: {
          content: { fontSize: Tokens.Text(1), paddingBlock: Tokens.Spacing(3) },
          line: { paddingInline: Tokens.Spacing(3) }
        },
        2: { content: { fontSize: Tokens.Text("code") } }
      },
      { default: "2" }
    ),
    tone: Variant.make(
      CodeToneSchema,
      {
        default: {},
        destructive: { root: { borderColor: Tokens.Colors("danger") }, title: { color: Tokens.Colors("danger") } }
      },
      { default: "default" }
    )
  }
})
