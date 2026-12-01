import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { CodeBlockTuiRecipe } from "./code-block.component.recipe.tui.ts"
import type { Language, LineMark, TokenKind } from "./code-block.schema.ts"
import { mapCodeToHighlightTokens } from "./highlight.pure.map.ts"

export const CodeBlockTui = <Msg>(
  h: OpenTui.H<Msg>,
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
  }
) => {
  const props = { size: options.size ?? "2", tone: options.tone ?? "default" }
  const styles = getTuiStyles({ recipe: CodeBlockTuiRecipe, ...look, props })
  const { root, header, title, copy, content, lineNumber } = styles
  const tokenText = (kind: TokenKind) =>
    Match.value(kind).pipe(
      Match.when("plain", () => root.text),
      Match.orElse(
        (state) => getTuiStyles({ recipe: CodeBlockTuiRecipe, ...look, props, states: { [state]: true } }).token.text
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
  const width = String(first + lines.length - 1).length
  const fill = root.box.backgroundColor ?? "transparent"
  const label = (text: string, style: { readonly fg?: string; readonly attributes?: number }) =>
    h.text.style({ ...style, bg: fill }).children(` ${text} `)
  return h.box.style({ ...root.box, flexDirection: "column" }).children(
    h.box
      .style({
        ...header.box,
        flexDirection: "row",
        marginTop: -1,
        justifyContent: Match.value(options.title).pipe(
          Match.when(undefined, () => "flex-end" as const),
          Match.orElse(() => "space-between" as const)
        )
      })
      .children(
        Match.value(options.title).pipe(
          Match.when(undefined, () => undefined),
          Match.orElse((text) => label(text, title.text))
        ),
        Match.value(options.copy === false).pipe(
          Match.when(true, () => undefined),
          Match.orElse(() =>
            label(
              Match.value(options.copied === true).pipe(
                Match.when(true, () => "✓ Copied"),
                Match.orElse(() => "⧉ Copy")
              ),
              copy.text
            )
          )
        )
      ),
    h.box.style({ ...content.box, flexDirection: "column" }).children(
      ...lines.map((text, index) => {
        const n = first + index
        const mark = options.marks?.[String(n)]
        const { line } = getTuiStyles({
          recipe: CodeBlockTuiRecipe,
          ...look,
          props,
          states: Match.value(mark).pipe(
            Match.when(undefined, () => ({})),
            Match.orElse((m) => ({ [m]: true }))
          )
        })
        return h.box.style({ ...line.box, flexDirection: "row" }).children(
          Match.value(options.lineNumbers === true).pipe(
            Match.when(true, () =>
              h.box
                .style({ ...lineNumber.box, flexDirection: "row", justifyContent: "flex-end" })
                .children(h.text.style(lineNumber.text).children(String(n).padStart(width)))
            ),
            Match.orElse(() => undefined)
          ),
          ...Match.value(text).pipe(
            Match.when("", () => [h.text.style(kinds.plain).children(" ")]),
            Match.orElse((code) =>
              mapCodeToHighlightTokens({ code, language: options.language ?? "ts" }).map(([kind, part]) =>
                h.text.style(kinds[kind]).children(part)
              )
            )
          )
        )
      })
    )
  )
}
