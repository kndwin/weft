import { CodeBlock } from "@weft/components/code-block"
import { StackItem } from "@weft/components/layout/stack"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"

export const title = "Line numbers and highlighted lines"
export const order = 2

const code = `export const ButtonBaseRecipe = Recipe.make(ButtonParts)({
  base: { root: { display: Style.Display.InlineFlex } },
  variants: {
    tone: Variant.make(ToneSchema, {
      primary: { root: { background: Tokens.Colors({ value: "accent" }) } },
      neutral: { root: { background: Tokens.Colors({ value: "surface" }) } },
      danger: { root: { background: Tokens.Colors({ value: "danger" }) } }
    })
  }
})`

export default Html.component({ name: "CodeBlockLineNumbers", model: Schema.Null, message: Schema.Never }).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    StackItem(h.div, { fill: true }).children(
      CodeBlock(h, {
        code,
        title: "button.component.recipe.ts",
        lineNumbers: true,
        startLine: 10,
        marks: { 14: "highlighted", 15: "highlighted", 16: "highlighted" },
        key: "numbers"
      })
    )
})
