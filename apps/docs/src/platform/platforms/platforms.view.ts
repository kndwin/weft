import { Button } from "@weft/components/button"
import { ButtonNative } from "@weft/components/button-native"
import { ButtonTui } from "@weft/components/button-tui"
import * as MockHost from "../mock-host/mock-host.make.ts"
import { NativeTree, TuiTree } from "../mock-host/mock-host.view.ts"
import { CodeBlock } from "@weft/components/code-block"
import { DeviceFrame } from "@weft/components/device-frame"
import { Center } from "@weft/components/layout/center"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Tabs } from "@weft/components/tabs"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import { mapCssColorToHex } from "@weft/design-system/Color"
import { Match, Option, Schema } from "effect"
import buttonRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.ts?raw"
import buttonWebRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.web.ts?raw"
import buttonTuiRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.tui.ts?raw"
import buttonNativeRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.native.ts?raw"
import type { Vars } from "../theme/theme.schema.ts"
import { Heading } from "../ui/ui.view.ts"
import { platformTabs, terminalCells } from "./platforms.constant.ts"
import { getTerminalVars } from "./platforms.pure.ts"
import { type Platform, PlatformSchema, type Specimen } from "./platforms.schema.ts"

const showcase: ReadonlyArray<Specimen> = [
  { tone: "primary", label: "Save" },
  { tone: "neutral", label: "Cancel", focused: true },
  { tone: "danger", label: "Delete" },
  { tone: "ghost", label: "More" },
  { tone: "neutral", label: "Disabled", disabled: true }
]

const recipes: Record<Platform, { readonly name: string; readonly code: string }> = {
  web: { name: "button.component.recipe.web.ts", code: buttonWebRecipe },
  terminal: { name: "button.component.recipe.tui.ts", code: buttonTuiRecipe },
  ios: { name: "button.component.recipe.native.ts", code: buttonNativeRecipe },
  android: { name: "button.component.recipe.native.ts", code: buttonNativeRecipe }
}

const hexOf = (color: string | undefined, fallback: string) =>
  Option.getOrElse(mapCssColorToHex({ color: color ?? "" }), () => fallback)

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

const TerminalScreen = <Msg>(h: Html.H<Msg>, pageVars: Vars, specimens: ReadonlyArray<Specimen>) => {
  const vars = getTerminalVars({ vars: pageVars, cells: terminalCells })
  const screen = hexOf(vars["--gray-1"], "#000000")
  const fg = hexOf(vars["--gray-12"], "#ffffff")
  const look = { theme: { vars: { base: vars, modes: {} } } }
  return Text(h.div, { mono: true, size: "1" })
    .attr(
      "style",
      `background:${screen};color:${fg};line-height:1.2;padding:1.2em 1ch;display:flex;flex-wrap:wrap;align-items:flex-start;column-gap:1ch;row-gap:1.2em`
    )
    .children(
      ...specimens.flatMap((specimen) =>
        TuiTree(h, MockHost.makeTree(ButtonTui(terminalH as never, look, specimen)), screen, fg)
      )
    )
}

const NativeScreen = <Msg>(h: Html.H<Msg>, vars: Vars, specimens: ReadonlyArray<Specimen>) => {
  const look = { theme: { vars: { base: vars, modes: {} } } }
  return specimens.flatMap((specimen) =>
    NativeTree(h, MockHost.makeTree(ButtonNative(nativeH as never, look, specimen)))
  )
}

export const PlatformPreview = <Msg>(
  h: Html.H<Msg>,
  options: { readonly platform: Platform; readonly vars: Vars; readonly specimens: ReadonlyArray<Specimen> }
) =>
  Match.value(options.platform).pipe(
    Match.when("web", () =>
      DeviceFrame(h, {
        device: "browser",
        label: "Web",
        children: [
          HStack(h.div, { gap: "2", wrap: true, align: "center", justify: "center" }).children(
            ...options.specimens.map((specimen) =>
              Button(h, {
                tone: specimen.tone,
                size: specimen.size,
                disabled: specimen.disabled,
                children: specimen.label
              })
            )
          )
        ]
      })
    ),
    Match.when("terminal", () =>
      DeviceFrame(h, {
        device: "terminal",
        label: "Terminal",
        children: [TerminalScreen(h, options.vars, options.specimens)]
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
          children: NativeScreen(h, options.vars, options.specimens)
        })
      )
    )
  )

export const PlatformsSection = <Msg>(
  h: Html.H<Msg>,
  options: {
    readonly platform: Platform
    readonly vars: Vars
    readonly onSelect: (platform: Platform) => Msg
  }
) =>
  VStack(h.section, { gap: "4" }).children(
    Heading(h, "Platforms"),
    Text(h.p, { tone: "muted" }).children(
      "One recipe, an override per engine, drawn in your theme. Pick a platform and the examples below follow it. The terminal and phones are mocked in the browser from the styles each engine resolves."
    ),
    Tabs(h, {
      key: "platform-tabs",
      label: "Platform",
      value: options.platform,
      onSelect: ({ value }) =>
        Option.getOrUndefined(Option.map(Schema.decodeUnknownOption(PlatformSchema)(value), options.onSelect)),
      tabs: platformTabs.map(({ value, label }) => ({
        value,
        label,
        content: [
          VStack(h.div, { gap: "4" }).children(
            PlatformPreview(h, { platform: value, vars: options.vars, specimens: showcase }),
            CodeBlock(h, {
              key: `recipe-${value}`,
              code: recipes[value].code,
              files: [recipes[value], { name: "button.component.recipe.ts", code: buttonRecipe }],
              lineNumbers: true,
              collapsible: true
            })
          )
        ]
      }))
    })
  )
