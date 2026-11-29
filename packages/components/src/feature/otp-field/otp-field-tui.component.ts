import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/Styles"
import type { Look } from "@weft/engine-tui/StylesSchema"
import { Array, Match } from "effect"
import { TextTui } from "../../platform/text/text-tui.component.ts"
import { OtpFieldTuiRecipe } from "./otp-field.component.recipe.tui.ts"

export const OtpFieldTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: string
    readonly length?: number | undefined
    readonly focused?: number | undefined
    readonly invalid?: boolean | undefined
    readonly disabled?: boolean | undefined
    readonly hint?: string | undefined
  }
) => {
  const disabled = options.disabled === true
  const { root } = getTuiStyles({ recipe: OtpFieldTuiRecipe, ...look, states: { disabled } })
  const dim = root.text.attributes ?? 0
  const slot = (index: number) => {
    const char = options.value.charAt(index)
    const focused = options.focused === index
    const { slot: style } = getTuiStyles({
      recipe: OtpFieldTuiRecipe,
      ...look,
      states: { filled: char !== "", invalid: options.invalid === true, focusVisible: focused, disabled }
    })
    const { width: _width, height: _height, ...frame } = style.box
    return h.box.style({ ...frame, flexDirection: "row" }).children(
      Match.value(char).pipe(
        Match.when("", () =>
          Match.value(focused).pipe(
            Match.when(true, () => h.text.style({ fg: style.box.borderColor ?? "", attributes: dim }).children("▁")),
            Match.orElse(() => h.text.style({ fg: root.text.fg ?? "", attributes: dim }).children(" "))
          )
        ),
        Match.orElse((text) =>
          h.text.style({ ...style.text, attributes: (style.text.attributes ?? 0) | dim }).children(text)
        )
      )
    )
  }
  return h.box.style({ flexDirection: "column" }).children(
    TextTui(h, look, { size: "2", weight: "medium", children: options.label }),
    h.box
      .style({ ...root.box, flexDirection: "row", gap: 0 })
      .children(...Array.makeBy(options.length ?? 6, slot)),
    Match.value(options.hint).pipe(
      Match.when(undefined, () => undefined),
      Match.orElse((text) => TextTui(h, look, { size: "2", tone: "muted", children: text }))
    )
  )
}
