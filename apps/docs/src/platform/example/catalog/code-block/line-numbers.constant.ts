import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    title: "button.component.recipe.ts",
    lineNumbers: true,
    startLine: 10,
    marks: { 14: "highlighted", 15: "highlighted", 16: "highlighted" },
    code: `export const ButtonBaseRecipe = Recipe.make(ButtonParts)({
  base: { root: { display: Style.Display.InlineFlex } },
  variants: {
    tone: Variant.make(ToneSchema, {
      primary: { root: { background: Tokens.Accent({ value: 9 }) } },
      neutral: { root: { background: Tokens.Gray({ value: 1 }) } },
      danger: { root: { background: Tokens.Danger({ value: 9 }) } }
    })
  }
})`
  }
]
