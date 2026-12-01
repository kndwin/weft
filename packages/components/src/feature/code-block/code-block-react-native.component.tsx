import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { CodeBlockNativeRecipe } from "./code-block.component.recipe.native.ts"
import type { Language, LineMark, TokenKind } from "./code-block.schema.ts"
import { mapCodeToHighlightTokens } from "./highlight.pure.map.ts"

export const CodeBlockReactNative = (options: {
  readonly look: Look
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
  readonly onCopy?: (() => void) | undefined
}) => {
  const look = options.look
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
  const mono = { ...(root.text as RN.TextStyle), ...(content.text as RN.TextStyle) }
  const button = Match.value(options.copy === false).pipe(
    Match.when(true, () => null),
    Match.orElse(() => (
      <RN.Pressable
        role="button"
        accessibilityLabel={Match.value(copied).pipe(
          Match.when(true, () => "Copied"),
          Match.orElse(() => "Copy")
        )}
        onPress={options.onCopy}
        style={copy.view as RN.ViewStyle}
      >
        <RN.Text style={copy.text as RN.TextStyle}>
          {Match.value(copied).pipe(
            Match.when(true, () => "✓"),
            Match.orElse(() => "⧉")
          )}
        </RN.Text>
      </RN.Pressable>
    ))
  )
  return (
    <RN.View style={root.view as RN.ViewStyle}>
      {Match.value(floating).pipe(
        Match.when(true, () => null),
        Match.orElse(() => (
          <RN.View style={header.view as RN.ViewStyle}>
            <RN.Text style={title.text as RN.TextStyle}>{options.title ?? ""}</RN.Text>
            {button}
          </RN.View>
        ))
      )}
      <RN.View style={content.view as RN.ViewStyle}>
        {lines.map((text, index) => {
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
          return (
            <RN.View key={index} style={line.view as RN.ViewStyle}>
              {Match.value(options.lineNumbers === true).pipe(
                Match.when(true, () => (
                  <RN.Text
                    style={{
                      ...mono,
                      ...(lineNumber.view as RN.TextStyle),
                      ...(lineNumber.text as RN.TextStyle)
                    }}
                  >
                    {String(n)}
                  </RN.Text>
                )),
                Match.orElse(() => null)
              )}
              <RN.Text
                style={{
                  ...mono,
                  flexShrink: Match.value(options.wrap === true).pipe(
                    Match.when(true, () => 1),
                    Match.orElse(() => 0)
                  )
                }}
              >
                {Match.value(text).pipe(
                  Match.when("", () => " "),
                  Match.orElse((code) =>
                    mapCodeToHighlightTokens({ code, language: options.language ?? "ts" }).map(([kind, part], at) => (
                      <RN.Text key={at} style={kinds[kind] as RN.TextStyle}>
                        {part}
                      </RN.Text>
                    ))
                  )
                )}
              </RN.Text>
            </RN.View>
          )
        })}
      </RN.View>
      {Match.value(floating).pipe(
        Match.when(true, () => button),
        Match.orElse(() => null)
      )}
    </RN.View>
  )
}
