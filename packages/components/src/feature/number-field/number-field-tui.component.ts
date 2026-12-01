import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import * as Tui from "@weft/engine-tui/tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { NumberFieldTuiRecipe } from "./number-field.component.recipe.tui.ts"

export const NumberFieldTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: number | null
    readonly min?: number | undefined
    readonly max?: number | undefined
    readonly disabled?: boolean | undefined
    readonly invalid?: boolean | undefined
    readonly focused?: "input" | "decrement" | "increment" | undefined
  }
) => {
  const disabled = options.disabled === true
  const value = options.value ?? 0
  const { root, label, group, input } = getTuiStyles({
    recipe: NumberFieldTuiRecipe,
    ...look,
    states: { disabled, focused: options.focused === "input", invalid: options.invalid === true }
  })
  const dim = root.text.attributes ?? 0
  const step = (glyph: string, blocked: boolean, focused: boolean) => {
    const { step: style } = getTuiStyles({
      recipe: NumberFieldTuiRecipe,
      ...look,
      states: { disabled: disabled || blocked, focusVisible: focused }
    })
    const left = style.box.paddingLeft ?? 0
    const right = style.box.paddingRight ?? 0
    const width = glyph.length + left + right
    const edge = { fg: style.box.backgroundColor ?? "transparent", attributes: style.text.attributes ?? 0 }
    return h.box.style({ flexDirection: "column", flexShrink: 0 }).children(
      h.text.style(edge).children(Tui.HalfBlock.top.repeat(width)),
      h.box
        .style({
          backgroundColor: style.box.backgroundColor ?? "transparent",
          paddingLeft: left,
          paddingRight: right
        })
        .children(h.text.style({ ...style.text, attributes: (style.text.attributes ?? 0) | dim }).children(glyph)),
      h.text.style(edge).children(Tui.HalfBlock.bottom.repeat(width))
    )
  }
  const { height: _height, ...frame } = group.box
  return h.box.style({ ...root.box, flexDirection: "column", gap: 0 }).children(
    h.text.style({ ...label.text, attributes: (label.text.attributes ?? 0) | dim }).children(options.label),
    h.box.style({ flexDirection: "row", alignItems: "center", gap: 1 }).children(
      step("−", options.min !== undefined && value <= options.min, options.focused === "decrement"),
      h.box.style({ ...frame, flexDirection: "row", justifyContent: "center", flexGrow: 1 }).children(
        h.text.style({ ...input.text, attributes: (input.text.attributes ?? 0) | dim }).children(
          Match.value(options.value).pipe(
            Match.when(null, () => "–"),
            Match.orElse((n) => String(n))
          )
        ),
        Match.value(options.focused === "input").pipe(
          Match.when(true, () => h.text.style({ fg: group.box.borderColor ?? "" }).children("▏")),
          Match.orElse(() => undefined)
        )
      ),
      step("+", options.max !== undefined && value >= options.max, options.focused === "increment")
    )
  )
}
