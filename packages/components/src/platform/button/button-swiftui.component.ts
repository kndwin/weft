import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getSwiftUIStyles } from "@weft/engine-swiftui/styles"
import type { SlotStyle } from "@weft/engine-swiftui/styles-schema"
import { Match } from "effect"
import type * as SwiftUI from "effect-swiftui"
import type * as View from "effect/ui/View"
import { ButtonSwiftUIRecipe } from "./button.component.recipe.swiftui.ts"

const withText = <Msg>(
  label: ReturnType<View.WithTags<Msg, unknown, SwiftUI.Elements>["label"]["prop"]>,
  text: SlotStyle["text"]
) =>
  label
    .prop("fontSize", text.fontSize)
    .prop("fontWeight", text.fontWeight)
    .prop("fontDesign", text.fontDesign)
    .prop("monospaced", text.monospaced)
    .prop("italic", text.italic)
    .prop("underline", text.underline)
    .prop("strikethrough", text.strikethrough)
    .prop("textCase", text.textCase)
    .prop("tracking", text.tracking)
    .prop("lineSpacing", text.lineSpacing)
    .prop("multilineTextAlignment", text.multilineTextAlignment)
    .prop("truncationMode", text.truncationMode)
    .prop("lineLimit", text.lineLimit)

export type ButtonSwiftUIOptions<Msg> = Recipe.Props<typeof ButtonSwiftUIRecipe> & {
  readonly label: string
  readonly onPress?: Msg | undefined
  readonly disabled?: boolean
  readonly pressed?: boolean
}

export const ButtonSwiftUI = <Msg>(
  h: View.WithTags<Msg, unknown, SwiftUI.Elements>,
  look: Look,
  options: ButtonSwiftUIOptions<Msg>
): View.ContainerBuilder<Msg, never, any, SwiftUI.NativeNode> => {
  const { root } = getSwiftUIStyles({
    recipe: ButtonSwiftUIRecipe,
    ...look,
    props: options,
    states: { disabled: options.disabled === true, pressed: options.pressed === true }
  })
  const label = withText(h.label.prop("value", options.label).prop("style", root.label as never), root.text)
  const button = h.button
    .prop("title", options.label)
    .prop("buttonStyle", "plain")
    .prop("disabled", options.disabled === true)
    .prop("style", root.box as never)
    .children(label)
  return Match.value(options.onPress).pipe(
    Match.when(undefined, () => button),
    Match.orElse((message) => button.on("press", message))
  )
}
