import { CodeBlock } from "@weft/components/code-block"
import { VStack } from "@weft/components/layout/stack"
import { StepDiagram } from "@weft/components/step-diagram"
import { Section } from "@weft/components/layout/section"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import { Match } from "effect"
import { Embed } from "@weft/loom/embed"
import type { Child } from "@effect/ui/View"
import type { Block, TerminalFrame } from "../content/block.schema.ts"
import { mapTerminalTextToRuns } from "./terminal.pure.map.ts"

export const TerminalScreen = <Msg>(h: Html.H<Msg>, title: string, frame: TerminalFrame) =>
  Text(h.pre, { mono: true, size: "1" })
    .attr("aria-label", title)
    .attr("style", `background:${frame.background};overflow-x:auto;line-height:1.2;padding:0`)
    .children(
      ...frame.lines.map((line) =>
        h.span.attr("style", "display:flex;height:1.2em").children(
          ...line.map((span) =>
            h.span
              .attr(
                "style",
                [
                  "display:flex;white-space:pre",
                  `color:${span.fg}`,
                  `background:${span.bg}`,
                  ...Match.value(span.bold).pipe(
                    Match.when(true, () => ["font-weight:700"]),
                    Match.orElse(() => [])
                  ),
                  ...Match.value(span.dim).pipe(
                    Match.when(true, () => [`color:color-mix(in srgb, ${span.fg} 50%, ${span.bg})`]),
                    Match.orElse(() => [])
                  )
                ].join(";")
              )
              .children(
                ...mapTerminalTextToRuns({ text: span.text, fg: span.fg, bg: span.bg }).map((run) =>
                  Match.value(run.block).pipe(
                    Match.when(undefined, () => h.span.children(run.text)),
                    Match.orElse((block) => h.span.attr("style", `width:1ch;${block}`).children(run.text))
                  )
                )
              )
          )
        )
      )
    )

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
      Match.tag("Code", ({ code, title, language, lineNumbers, collapsible, files }) =>
        CodeBlock(h, { code, title, language, lineNumbers, collapsible, files, key: `${key}-${index}` })
      ),
      Match.tag("Entries", ({ entries }) =>
        VStack(h.div, { gap: "6" }).children(
          ...entries.map((entry, entryIndex) =>
            VStack(h.section, { gap: "2" }).children(
              Text(h.h3, { mono: entry.mono, weight: "semibold", size: "3" }).children(entry.title),
              Text(h.p).children(entry.text),
              ...Match.value(entry.code).pipe(
                Match.when(undefined, () => []),
                Match.orElse((code) => [
                  CodeBlock(h, { code, language: entry.language, key: `${key}-${index}-${entryIndex}` })
                ])
              )
            )
          )
        )
      ),
      Match.tag(
        "Loom",
        ({ _tag, ...props }) => Embed(h, { key: `${key}-${index}-${props.title}`, props }) as Child<Msg>
      ),
      Match.tag("Diagram", (diagram) => StepDiagram(h, { ...diagram, key: `${key}-${index}` })),
      Match.tag("Image", ({ src, alt, width, height, caption }) =>
        VStack(h.figure, { gap: "2" })
          .attr("style", "margin:0")
          .children(
            h.img
              .attr("src", src)
              .attr("alt", alt)
              .attr("width", String(width))
              .attr("height", String(height))
              .attr("loading", "lazy")
              .attr("style", "width:100%;height:auto;border-radius:8px;border:1px solid var(--gray-6)"),
            ...Match.value(caption).pipe(
              Match.when(undefined, () => []),
              Match.orElse((text) => [Text(h.figcaption, { size: "2", tone: "muted" }).children(text)])
            )
          )
      ),
      Match.tag("Terminal", ({ frame, title }) =>
        Section(h.div, { surface: "card", pad: "3", gap: "2" }).children(
          Text(h.div, { size: "1", tone: "muted", mono: true }).children(title),
          TerminalScreen(h, title, frame)
        )
      ),
      Match.exhaustive
    )
  )
