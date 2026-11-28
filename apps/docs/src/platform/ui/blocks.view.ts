import { CodeBlock } from "@weft/components/code-block"
import { Grid } from "@weft/components/layout/grid"
import { Section } from "@weft/components/layout/section"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import { Match } from "effect"
import type { Block } from "../content/block.schema.ts"

export const Blocks = <Msg>(h: Html.H<Msg>, key: string, blocks: ReadonlyArray<Block>, compact: boolean) =>
  blocks.map((block, index) =>
    Match.value(block).pipe(
      Match.tag("Text", ({ text }) =>
        Match.value(compact).pipe(
          Match.when(true, () => Text(h.p, { size: "2", tone: "muted" }).children(text)),
          Match.orElse(() => Text(h.p).children(text))
        )
      ),
      Match.tag("Notice", ({ text }) =>
        Section(h.div, { surface: "muted", pad: "4" }).children(Text(h.p, { size: "2" }).children(text))
      ),
      Match.tag("Code", ({ code, title, language, lineNumbers, collapsible }) =>
        CodeBlock(h, { code, title, language, lineNumbers, collapsible, key: `${key}-${index}` })
      ),
      Match.tag("Cards", ({ cards }) =>
        Grid(h.div, { columns: "3", gap: "3", stack: true }).children(
          ...cards.map((card) =>
            Section(h.div, { surface: "card", pad: "4", gap: "2" }).children(
              Text(h.span, { mono: card.mono, weight: "semibold", size: "2" }).children(card.title),
              Text(h.p, { size: "2", tone: "muted" }).children(card.text)
            )
          )
        )
      ),
      Match.tag("Terminal", ({ frame, title }) =>
        Section(h.div, { surface: "card", pad: "3", gap: "2" }).children(
          Text(h.div, { size: "1", tone: "muted", mono: true }).children(title),
          Text(h.pre, { mono: true, size: "1" })
            .attr("aria-label", title)
            .attr("style", `background:${frame.background};overflow-x:auto;line-height:1.2;padding:0`)
            .children(
              ...frame.lines.flatMap((line, row) => [
                ...line.map((span) =>
                  h.span
                    .attr(
                      "style",
                      [
                        `color:${span.fg}`,
                        `background:${span.bg}`,
                        ...Match.value(span.bold).pipe(
                          Match.when(true, () => ["font-weight:700"]),
                          Match.orElse(() => [])
                        ),
                        ...Match.value(span.dim).pipe(
                          Match.when(true, () => ["opacity:0.5"]),
                          Match.orElse(() => [])
                        )
                      ].join(";")
                    )
                    .children(span.text)
                ),
                ...Match.value(row < frame.lines.length - 1).pipe(
                  Match.when(true, () => ["\n"]),
                  Match.orElse(() => [])
                )
              ])
            )
        )
      ),
      Match.exhaustive
    )
  )
