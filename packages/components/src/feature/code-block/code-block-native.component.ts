import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { CodeBlockNativeRecipe } from "./code-block.component.recipe.native.ts"
import type { Language, LineMark, TokenKind } from "./code-block.schema.ts"
import { mapCodeToHighlightTokens } from "./highlight.pure.map.ts"

export const CodeBlockNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly code: string
    readonly title?: string | undefined
    readonly language?: Language | undefined
    readonly lineNumbers?: boolean | undefined
    readonly startLine?: number | undefined
    readonly marks?: Readonly<Record<string, LineMark>> | undefined
    readonly copy?: boolean | undefined
    readonly copied?: boolean | undefined
    readonly size?: "1" | "2" | undefined
    readonly tone?: "default" | "destructive" | undefined
    readonly wrap?: boolean | undefined
    readonly onCopy?: Msg | undefined
  }
) => {
  const props = { size: options.size ?? "2", tone: options.tone ?? "default" }
  const floating = options.title === undefined
  const copied = options.copied === true
  const { root, header, title, copy, content, lineNumber } = getNativeStyles({
    recipe: CodeBlockNativeRecipe,
    ...look,
    props,
    states: { floating, copied, wrap: options.wrap === true }
  })
  const tokenText = (kind: TokenKind) =>
    Match.value(kind).pipe(
      Match.when("plain", () => ({})),
      Match.orElse(
        (state) =>
          getNativeStyles({ recipe: CodeBlockNativeRecipe, ...look, props, states: { [state]: true } }).token.text
      )
    )
  const kinds = {
    comment: tokenText("comment"),
    string: tokenText("string"),
    keyword: tokenText("keyword"),
    number: tokenText("number"),
    type: tokenText("type"),
    call: tokenText("call"),
    plain: tokenText("plain")
  }
  const first = options.startLine ?? 1
  const lines = options.code.replace(/\n$/, "").split("\n")
  const mono = { ...(root.text as UiNative.TextStyle), ...(content.text as UiNative.TextStyle) }
  const button = Match.value(options.copy === false).pipe(
    Match.when(true, () => undefined),
    Match.orElse(() =>
      Pressable(h, { onPress: options.onCopy })
        .attr("role", "button")
        .attr(
          "accessibilityLabel",
          Match.value(copied).pipe(
            Match.when(true, () => "Copied"),
            Match.orElse(() => "Copy")
          )
        )
        .style(copy.view as UiNative.ViewStyle)
        .children(
          h.text.style(copy.text as UiNative.TextStyle).children(
            Match.value(copied).pipe(
              Match.when(true, () => "✓"),
              Match.orElse(() => "⧉")
            )
          )
        )
    )
  )
  return h.view.style(root.view as UiNative.ViewStyle).children(
    Match.value(floating).pipe(
      Match.when(true, () => undefined),
      Match.orElse(() =>
        h.view
          .style(header.view as UiNative.ViewStyle)
          .children(h.text.style(title.text as UiNative.TextStyle).children(options.title ?? ""), button)
      )
    ),
    h.view.style(content.view as UiNative.ViewStyle).children(
      ...lines.map((text, index) => {
        const n = first + index
        const mark = options.marks?.[String(n)]
        const { line } = getNativeStyles({
          recipe: CodeBlockNativeRecipe,
          ...look,
          props,
          states: Match.value(mark).pipe(
            Match.when(undefined, () => ({})),
            Match.orElse((m) => ({ [m]: true }))
          )
        })
        return h.view.style(line.view as UiNative.ViewStyle).children(
          Match.value(options.lineNumbers === true).pipe(
            Match.when(true, () =>
              h.text
                .style({
                  ...mono,
                  ...(lineNumber.view as UiNative.TextStyle),
                  ...(lineNumber.text as UiNative.TextStyle)
                })
                .children(String(n))
            ),
            Match.orElse(() => undefined)
          ),
          h.text
            .style({
              ...mono,
              flexShrink: Match.value(options.wrap === true).pipe(
                Match.when(true, () => 1),
                Match.orElse(() => 0)
              )
            })
            .children(
              ...Match.value(text).pipe(
                Match.when("", () => ["\u00A0"]),
                Match.orElse((code) =>
                  mapCodeToHighlightTokens({ code, language: options.language ?? "ts" }).map(([kind, part]) =>
                    h.text.style(kinds[kind] as UiNative.TextStyle).children(part)
                  )
                )
              )
            )
        )
      })
    ),
    Match.value(floating).pipe(
      Match.when(true, () => button),
      Match.orElse(() => undefined)
    )
  )
}
