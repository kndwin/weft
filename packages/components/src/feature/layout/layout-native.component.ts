import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { TextNative } from "../../platform/text/text-native.component.ts"
import {
  LayoutContentNativeRecipe,
  LayoutFooterNativeRecipe,
  LayoutHeaderNativeRecipe,
  LayoutNativeRecipe,
  LayoutPanelNativeRecipe
} from "./layout.component.recipe.native.ts"

export const LayoutNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly header?: string | ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
    readonly start?: string | ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
    readonly content?: string | ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
    readonly end?: string | ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
    readonly footer?: string | ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
  }
) => {
  const root = getNativeStyles({ recipe: LayoutNativeRecipe, ...look }).root
  const header = getNativeStyles({ recipe: LayoutHeaderNativeRecipe, ...look }).root
  const content = getNativeStyles({ recipe: LayoutContentNativeRecipe, ...look }).root
  const footer = getNativeStyles({ recipe: LayoutFooterNativeRecipe, ...look }).root
  const getPanel = (side: "start" | "end") =>
    getNativeStyles({ recipe: LayoutPanelNativeRecipe, ...look, props: { side } }).root
  const region = (
    slot: string | ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined,
    view: UiNative.ViewStyle,
    text: (label: string) => UiNative.NoTextInput<Msg, unknown>
  ) =>
    [slot ?? []]
      .filter((value) => value.length > 0)
      .map((value) =>
        h.view.style(view).children(
          ...Match.value(value).pipe(
            Match.when(Match.string, (label) => [text(label)]),
            Match.orElse((children) => children)
          )
        )
      )
  return h.view
    .style(root.view as UiNative.ViewStyle)
    .children(
      ...region(options.header, header.view as UiNative.ViewStyle, (label) =>
        TextNative(h, look, { weight: "semibold", children: label })
      ),
      ...region(options.start, getPanel("start").view as UiNative.ViewStyle, (label) =>
        TextNative(h, look, { tone: "muted", children: label })
      ),
      ...region(options.content ?? " ", content.view as UiNative.ViewStyle, (label) =>
        TextNative(h, look, { children: label })
      ),
      ...region(options.end, getPanel("end").view as UiNative.ViewStyle, (label) =>
        TextNative(h, look, { tone: "muted", children: label })
      ),
      ...region(options.footer, footer.view as UiNative.ViewStyle, (label) =>
        TextNative(h, look, { size: "1", tone: "muted", children: label })
      )
    )
}
