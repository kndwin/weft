import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { FieldTuiRecipe } from "./field.component.recipe.tui.ts"
import { InputTuiRecipe } from "./input.component.recipe.tui.ts"

export const FieldTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly value: string
    readonly label?: string | undefined
    readonly placeholder?: string | undefined
    readonly description?: string | undefined
    readonly error?: string | undefined
    readonly invalid?: boolean | undefined
    readonly disabled?: boolean | undefined
    readonly focused?: boolean | undefined
    readonly type?: string | undefined
    readonly size?: "1" | "2" | undefined
  }
) => {
  const invalid = options.invalid === true
  const disabled = options.disabled === true
  const focused = options.focused === true
  const { root, label, description, error } = getTuiStyles({
    recipe: FieldTuiRecipe,
    ...look,
    states: { disabled, invalid }
  })
  const input = getTuiStyles({
    recipe: InputTuiRecipe,
    ...look,
    props: { size: options.size ?? "2" },
    states: { invalid, disabled, focusVisible: focused }
  }).root
  const shown = Match.value(options.type).pipe(
    Match.when("password", () => "•".repeat(options.value.length)),
    Match.orElse(() => options.value)
  )
  const { height: _height, ...frame } = input.box
  const tint = (text: { readonly fg?: string; readonly attributes?: number }) => ({
    ...text,
    attributes: (text.attributes ?? 0) | (root.text.attributes ?? 0)
  })
  return h.box.style({ ...root.box, flexDirection: "column" }).children(
    Match.value(options.label).pipe(
      Match.when(undefined, () => undefined),
      Match.orElse((text) => h.text.style(tint(label.text)).children(text))
    ),
    h.box.style({ ...frame, flexDirection: "row" }).children(
      Match.value(shown).pipe(
        Match.when("", () => h.text.style(tint(description.text)).children(options.placeholder ?? " ")),
        Match.orElse((text) => h.text.style(tint(input.text)).children(text))
      ),
      Match.value(focused).pipe(
        Match.when(true, () => h.text.style({ fg: input.box.borderColor ?? "" }).children("▏")),
        Match.orElse(() => undefined)
      )
    ),
    Match.value(options.description).pipe(
      Match.when(undefined, () => undefined),
      Match.orElse((text) => h.text.style(tint(description.text)).children(text))
    ),
    Match.value(invalid && options.error !== undefined).pipe(
      Match.when(true, () => h.text.style(tint(error.text)).children(`✕ ${options.error ?? ""}`)),
      Match.orElse(() => undefined)
    )
  )
}
