import { CodeBlock } from "@weft/components/code-block"
import { DeviceFrame } from "@weft/components/device-frame"
import { Center } from "@weft/components/layout/center"
import { VStack } from "@weft/components/layout/stack"
import { Tabs } from "@weft/components/tabs"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import type { Input } from "@effect/ui/View"
import { mapCssColorToHex } from "@weft/design-system/Color"
import { Array, Match, Option, Schema } from "effect"
import * as MockHost from "../mock-host/mock-host.make.ts"
import { NativeTree, TuiTree } from "../mock-host/mock-host.view.ts"
import type { Vars } from "../theme/theme.schema.ts"
import { Heading } from "../ui/ui.view.ts"
import { platformTabs, recipeSources, terminalCells } from "./platforms.constant.ts"
import { getRecipeFiles, getTerminalVars } from "./platforms.pure.ts"
import {
  type Platform,
  type PlatformEntry,
  type PlatformRenderer,
  PlatformSchema,
  type Specimen
} from "./platforms.schema.ts"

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

const lookOf = (vars: Vars) => ({ theme: { vars: { base: vars, modes: {} } } })

const Placeholder = <Msg>(h: Html.H<Msg>, text: string) =>
  Center(h.div)
    .attr("style", "min-height:8em;padding:1em;text-align:center")
    .children(Text(h.p, { tone: "muted", size: "2" }).children(text))

const TerminalScreen = <Msg>(
  h: Html.H<Msg>,
  pageVars: Vars,
  renderer: PlatformRenderer,
  layout: PlatformEntry["layout"],
  specimens: ReadonlyArray<Specimen>
) => {
  const vars = getTerminalVars({ vars: pageVars, cells: terminalCells })
  const screen = hexOf(vars["--gray-1"], "#000000")
  const fg = hexOf(vars["--gray-12"], "#ffffff")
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
        "row-gap:1.2em"
      ].join(";")
    )
    .children(
      ...specimens.flatMap((specimen) =>
        TuiTree(h, MockHost.makeTree(renderer.render(terminalH as never, lookOf(vars), specimen)), screen, fg)
      )
    )
}

const NativeScreen = <Msg>(
  h: Html.H<Msg>,
  vars: Vars,
  renderer: PlatformRenderer,
  layout: PlatformEntry["layout"],
  specimens: ReadonlyArray<Specimen>
) => {
  const nodes = specimens.flatMap((specimen) =>
    NativeTree(h, MockHost.makeTree(renderer.render(nativeH as never, lookOf(vars), specimen)))
  )
  return Match.value(layout).pipe(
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
}

export const PlatformPreview = <Msg>(
  h: Html.H<Msg>,
  options: {
    readonly platform: Platform
    readonly vars: Vars
    readonly name: string
    readonly entry: PlatformEntry | undefined
    readonly specimens: ReadonlyArray<Specimen>
    readonly web: () => Input<Msg, never>
  }
) =>
  Match.value(options.platform).pipe(
    Match.when("web", () => DeviceFrame(h, { device: "browser", label: "Web", children: [options.web()] })),
    Match.when("terminal", () =>
      DeviceFrame(h, {
        device: "terminal",
        label: "Terminal",
        children: [
          Match.value(options.entry?.tui).pipe(
            Match.when(undefined, () =>
              Placeholder(
                h,
                `${options.name} has no terminal version yet: it needs a terminal recipe override and component.`
              )
            ),
            Match.orElse((renderer) =>
              TerminalScreen(h, options.vars, renderer, options.entry?.layout ?? "row", options.specimens)
            )
          )
        ]
      })
    ),
    Match.orElse((device) =>
      Center(h.div).children(
        DeviceFrame(h, {
          device,
          label: Match.value(device).pipe(
            Match.when("ios", () => "iOS (mocked)"),
            Match.orElse(() => "Android (mocked)")
          ),
          children: Match.value(options.entry?.native).pipe(
            Match.when(undefined, () => [
              Placeholder(
                h,
                `${options.name} has no native version yet: it needs a native recipe override and component.`
              )
            ]),
            Match.orElse((renderer) =>
              NativeScreen(h, options.vars, renderer, options.entry?.nativeLayout ?? "column", options.specimens)
            )
          )
        })
      )
    )
  )

export const PlatformsSection = <Msg>(
  h: Html.H<Msg>,
  options: {
    readonly platform: Platform
    readonly vars: Vars
    readonly name: string
    readonly recipe: string
    readonly entry: PlatformEntry | undefined
    readonly web: () => Input<Msg, never>
    readonly onSelect: (platform: Platform) => Msg
  }
) =>
  VStack(h.section, { gap: "4" }).children(
    Heading(h, "Platforms"),
    Text(h.p, { tone: "muted" }).children(
      "One recipe, an override per engine, drawn in your theme. Pick a platform and the examples below follow it. The terminal and phones run the real terminal and native components, drawn in the browser."
    ),
    Tabs(h, {
      key: "platform-tabs",
      label: "Platform",
      value: options.platform,
      onSelect: ({ value }) =>
        Option.getOrUndefined(Option.map(Schema.decodeUnknownOption(PlatformSchema)(value), options.onSelect)),
      tabs: platformTabs.map(({ value, label }) => {
        const files = getRecipeFiles({ recipe: options.recipe, platform: value, sources: recipeSources })
        return {
          value,
          label,
          content: [
            VStack(h.div, { gap: "4" }).children(
              PlatformPreview(h, {
                platform: value,
                vars: options.vars,
                name: options.name,
                entry: options.entry,
                specimens: options.entry?.showcase ?? [],
                web: options.web
              }),
              ...Option.match(Array.head(files), {
                onNone: () => [],
                onSome: (first) => [
                  CodeBlock(h, {
                    key: `recipe-${value}`,
                    code: first.code,
                    files,
                    lineNumbers: true,
                    collapsible: true
                  })
                ]
              })
            )
          ]
        }
      })
    })
  )
