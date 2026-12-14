import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getSwiftUIStyles } from "@weft/engine-swiftui/styles"
import type { SlotStyle } from "@weft/engine-swiftui/styles-schema"
import type * as SwiftUI from "effect-swiftui"
import type * as View from "effect/ui/View"
import { TextSwiftUIRecipe } from "./text.component.recipe.swiftui.ts"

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

export type TextSwiftUIOptions = Recipe.Props<typeof TextSwiftUIRecipe> & { readonly children: string }

export const TextSwiftUI = <Msg>(
  h: View.WithTags<Msg, unknown, SwiftUI.Elements>,
  look: Look,
  options: TextSwiftUIOptions
): View.ElementBuilder<Msg, never, any, SwiftUI.NativeNode> => {
  const { root } = getSwiftUIStyles({ recipe: TextSwiftUIRecipe, ...look, props: options })
  return withText(
    h.label.prop("value", options.children).prop("style", { ...root.box, ...root.label } as never),
    root.text
  )
}
