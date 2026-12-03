import { Text } from "@weft/components/text"
import { mapCssColorToHex } from "@weft/design-system/color"
import { Match, Option } from "effect"
import * as MockHost from "../mock-host/mock-host.make.ts"
import { NativeTree, TuiTree } from "../mock-host/mock-host.view.ts"
import { platformEntries, terminalCells } from "../platforms/platforms.constant.ts"
import { getTerminalVars } from "../platforms/platforms.pure.ts"
import type { PlatformRenderer, Specimen } from "../platforms/platforms.schema.ts"
import type { Vars } from "../theme/theme.schema.ts"
import { themes } from "../theme/themes.constant.ts"
import { LivePreviewDef } from "./live-preview.define.ts"
import { getCurrentPreviewState, getKeyedPreviewState, getShownSpecimens } from "./live-preview.pure.ts"
import { LivePreviewMessageSchema } from "./live-preview.schema.ts"

const terminalH = MockHost.make([
  "box",
  "text",
  "span",
  "b",
  "i",
  "u",
  "scrollbox",
  "input",
  "select",
  "tabSelect",
  "slider"
])
const nativeH = MockHost.make(["view", "text", "image", "scrollView", "textInput", "switch", "activityIndicator"])

const hexOf = (color: string | undefined, fallback: string) =>
  Option.getOrElse(mapCssColorToHex({ color: color ?? "" }), () => fallback)

const lookOf = (vars: Vars, name: string | undefined) => ({
  theme: { vars: { base: vars, modes: {} }, recipes: themes.find((theme) => theme.name === name)?.recipes ?? [] }
})

export const view = LivePreviewDef.view((h, model) => {
  const { page, platform, layout, specimens } = h.props
  const entry = platformEntries[page]
  const terminal = platform === "terminal"
  const vars = Match.value(terminal).pipe(
    Match.when(true, () => getTerminalVars({ vars: h.props.vars, cells: terminalCells })),
    Match.orElse(() => h.props.vars)
  )
  const renderer = Match.value(terminal).pipe(
    Match.when(true, () => entry?.tui),
    Match.orElse(() => entry?.native)
  )
  const reopen = Match.value(terminal).pipe(
    Match.when(true, () => platformEntries["button"]?.tui),
    Match.orElse(() => platformEntries["button"]?.native)
  )
  const interaction = entry?.interact
  const state = getCurrentPreviewState({ state: model.state, specimens })
  const shown = Match.value(interaction).pipe(
    Match.when(undefined, () => state.specimens),
    Match.orElse((found) => getShownSpecimens({ state, interaction: found }))
  )
  const pressOf = (index: number) =>
    Match.value(interaction).pipe(
      Match.when(undefined, () => undefined),
      Match.orElse(() => (texts: ReadonlyArray<string>) => LivePreviewMessageSchema.Pressed({ index, texts }))
    )
  const draw = (
    target: unknown,
    look: ReturnType<typeof lookOf>,
    found: PlatformRenderer,
    specimen: Specimen,
    index: number
  ) =>
    Match.value({ hidden: state.hidden.includes(index), reopen }).pipe(
      Match.when({ hidden: true, reopen: Match.defined }, ({ reopen: button }) =>
        button.render(target as never, look, {
          label: `Open ${entry?.recipe ?? "again"}`,
          tone: "neutral",
          focused: terminal && state.focus === index
        })
      ),
      Match.orElse(() => found.render(target as never, look, specimen))
    )
  const onKey = ({
    key,
    shift,
    ctrl,
    meta,
    alt
  }: {
    readonly key: string
    readonly shift: boolean
    readonly ctrl: boolean
    readonly meta: boolean
    readonly alt: boolean
  }) =>
    Match.value({ interaction, modified: ctrl || meta || alt }).pipe(
      Match.when({ modified: true }, () => undefined),
      Match.when({ interaction: Match.defined }, ({ interaction: found }) =>
        Match.value(getKeyedPreviewState({ state, interaction: found, key, shift })).pipe(
          Match.when(undefined, () => undefined),
          Match.orElse(() => LivePreviewMessageSchema.PressedKey({ key, shift }))
        )
      ),
      Match.orElse(() => undefined)
    )
  const live = interaction !== undefined
  const note = state.note
  return Match.value(renderer).pipe(
    Match.when(undefined, () => h.div),
    Match.orElse((found) =>
      Match.value(terminal).pipe(
        Match.when(true, () => {
          const screen = hexOf(vars["--gray-1"], "#000000")
          const fg = hexOf(vars["--gray-12"], "#ffffff")
          const look = lookOf(vars, h.props.theme)
          return Text(h.div, { mono: true, size: "1" })
            .attr(
              "style",
              [
                `background:${screen}`,
                `color:${fg}`,
                "line-height:1.2",
                "padding:1.2em 2ch",
                "display:flex",
                `flex-direction:${layout}`,
                "flex-wrap:wrap",
                "align-items:flex-start",
                "column-gap:2ch",
                "row-gap:1.2em",
                ...Match.value(live).pipe(
                  Match.when(true, () => ["cursor:pointer", "user-select:none", "outline-offset:-2px"]),
                  Match.orElse(() => [])
                )
              ].join(";")
            )
            .attrs(
              Match.value(live).pipe(
                Match.when(true, () => ({
                  tabindex: "0",
                  "aria-label": "Terminal preview: click, Tab, arrows, Space"
                })),
                Match.orElse(() => ({}))
              )
            )
            .on("keydown", onKey, { preventDefault: true })
            .children(
              ...shown.flatMap((specimen, index) =>
                TuiTree(
                  h,
                  MockHost.makeTree(draw(terminalH, look, found, specimen, index)),
                  screen,
                  fg,
                  pressOf(index),
                  [],
                  layout
                )
              ),
              ...Match.value(note).pipe(
                Match.when(null, () => []),
                Match.orElse((text) => [
                  h.div
                    .attr("style", `flex-basis:100%;color:color-mix(in srgb, ${fg} 55%, ${screen})`)
                    .children(`› ${text}`)
                ])
              )
            )
        }),
        Match.orElse(() => {
          const look = lookOf(vars, h.props.theme)
          const nodes = shown.flatMap((specimen, index) =>
            NativeTree(h, MockHost.makeTree(draw(nativeH, look, found, specimen, index)), pressOf(index))
          )
          const body = Match.value(layout).pipe(
            Match.when("row", () => [
              h.div
                .attr(
                  "style",
                  "display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px"
                )
                .children(...nodes)
            ]),
            Match.orElse(() => nodes)
          )
          return h.div
            .attr(
              "style",
              [
                "display:flex",
                "flex-direction:column",
                "gap:inherit",
                "justify-content:safe center",
                "flex-grow:1",
                ...Match.value(live).pipe(
                  Match.when(true, () => [
                    "cursor:pointer",
                    "user-select:none",
                    "-webkit-tap-highlight-color:transparent"
                  ]),
                  Match.orElse(() => [])
                )
              ].join(";")
            )
            .attrs(
              Match.value(live).pipe(
                Match.when(true, () => ({ tabindex: "0", "aria-label": "Phone preview: tap to try it" })),
                Match.orElse(() => ({}))
              )
            )
            .on("keydown", onKey, { preventDefault: true })
            .children(
              ...body,
              ...Match.value(note).pipe(
                Match.when(null, () => []),
                Match.orElse((text) => [
                  Text(h.p, { tone: "muted", size: "1" }).attr("style", "text-align:center;margin:0").children(text)
                ])
              )
            )
        })
      )
    )
  )
})
