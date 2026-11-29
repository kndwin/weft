import type { Html } from "@effect/ui/html"
import type { Input } from "@effect/ui/View"
import { Match } from "effect"
import { mapNativeStyleToCss } from "../platforms/platforms.pure.map.ts"
import { mapTerminalTextToRuns } from "../ui/terminal.pure.map.ts"
import { mapTuiBoxToCss, mapTuiTextToCss } from "./mock-host.pure.map.ts"
import type { MockNode } from "./mock-host.schema.ts"

const textTags = ["text", "span", "b", "i", "u", "a"]

const TuiText = <Msg>(h: Html.H<Msg>, text: string, fg: string, background: string) =>
  mapTerminalTextToRuns({ text, fg, bg: background }).map((run) =>
    Match.value(run.block).pipe(
      Match.when(undefined, () => run.text),
      Match.orElse((block) =>
        h.span.attr("style", `display:inline-block;width:1ch;height:1.2em;vertical-align:top;${block}`)
      )
    )
  )

export const TuiTree = <Msg>(
  h: Html.H<Msg>,
  nodes: ReadonlyArray<MockNode | string>,
  background: string,
  fg: string
): ReadonlyArray<Input<Msg, never>> =>
  nodes.map((node) =>
    Match.value(node).pipe(
      Match.when(Match.string, (text) => h.span.children(...TuiText(h, text, fg, background))),
      Match.orElse((element) =>
        Match.value(textTags.includes(element.tag)).pipe(
          Match.when(true, () => {
            const color = Match.value(element.style["fg"]).pipe(
              Match.when(Match.string, (c) => c),
              Match.orElse(() => fg)
            )
            const fill = Match.value(element.style["bg"]).pipe(
              Match.when(Match.string, (c) => c),
              Match.orElse(() => background)
            )
            return h.span
              .attr("style", `display:block;${mapTuiTextToCss({ style: element.style, background })}`)
              .children(...TuiTree(h, element.children, fill, color))
          }),
          Match.orElse(() => {
            const fill = Match.value(element.style["backgroundColor"]).pipe(
              Match.when(Match.string, (c) => c),
              Match.orElse(() => background)
            )
            return h.div
              .attr("style", mapTuiBoxToCss({ style: element.style }))
              .children(...TuiTree(h, element.children, fill, fg))
          })
        )
      )
    )
  )

const nativeView = "display:flex;flex-direction:column;box-sizing:border-box;position:relative;flex-shrink:0"

export const NativeTree = <Msg>(
  h: Html.H<Msg>,
  nodes: ReadonlyArray<MockNode | string>
): ReadonlyArray<Input<Msg, never>> =>
  nodes.map((node) =>
    Match.value(node).pipe(
      Match.when(Match.string, (text) => text),
      Match.orElse((element) =>
        Match.value(element.tag).pipe(
          Match.when("text", () =>
            h.span
              .attr("style", mapNativeStyleToCss({ style: element.style }))
              .children(...NativeTree(h, element.children))
          ),
          Match.when("image", () =>
            h.img
              .attr("src", String((element.props["source"] as { readonly uri?: unknown } | undefined)?.uri ?? ""))
              .attr("alt", "")
              .attr("style", `object-fit:cover;${mapNativeStyleToCss({ style: element.style })}`)
          ),
          Match.orElse(() =>
            h.div
              .attr("style", `${nativeView};${mapNativeStyleToCss({ style: element.style })}`)
              .children(...NativeTree(h, element.children))
          )
        )
      )
    )
  )
