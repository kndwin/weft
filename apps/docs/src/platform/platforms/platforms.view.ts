import { Button } from "@weft/components/button"
import { ButtonNativeRecipe } from "@weft/components/button-native-recipe"
import { ButtonTuiRecipe } from "@weft/components/button-tui-recipe"
import { CodeBlock } from "@weft/components/code-block"
import { DeviceFrame } from "@weft/components/device-frame"
import { Center } from "@weft/components/layout/center"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Tabs } from "@weft/components/tabs"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import { mapCssColorToHex } from "@weft/design-system/Color"
import { getNativeStyles } from "@weft/engine-native/Styles"
import { getTuiStyles } from "@weft/engine-tui/Styles"
import * as Tui from "@weft/engine-tui/Tui"
import { Match, Option, Schema } from "effect"
import buttonRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.ts?raw"
import buttonWebRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.web.ts?raw"
import buttonTuiRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.tui.ts?raw"
import buttonNativeRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.native.ts?raw"
import type { Vars } from "../theme/theme.schema.ts"
import { Heading } from "../ui/ui.view.ts"
import { platformTabs, terminalCells } from "./platforms.constant.ts"
import { getTerminalVars } from "./platforms.pure.ts"
import { mapNativeStyleToCss } from "./platforms.pure.map.ts"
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

const has = (mask: number | undefined, bit: number) => ((mask ?? 0) & bit) === bit

const TerminalButton = <Msg>(h: Html.H<Msg>, vars: Vars, screen: string, specimen: Specimen) => {
  const { root } = getTuiStyles({
    recipe: ButtonTuiRecipe,
    theme: { vars: { base: vars, modes: {} } },
    props: { tone: specimen.tone, size: specimen.size },
    states: {
      focusVisible: specimen.focused === true,
      disabled: specimen.disabled === true,
      pressed: specimen.pressed === true
    }
  })
  const fill = root.box.backgroundColor
  const fg = root.text.fg ?? hexOf(vars["--gray-12"], "#ffffff")
  const color = Match.value(has(root.text.attributes, Tui.attributeBits.dim)).pipe(
    Match.when(true, () => `color-mix(in srgb, ${fg} 50%, ${fill ?? screen})`),
    Match.orElse(() => fg)
  )
  const half = (side: string) =>
    Match.value(fill).pipe(
      Match.when(undefined, () => ""),
      Match.orElse((f) => `background:linear-gradient(to ${side},${f} 50%,transparent 50%)`)
    )
  const label = Match.value(root.uppercase).pipe(
    Match.when(true, () => specimen.label.toUpperCase()),
    Match.orElse(() => specimen.label)
  )
  return h.span.attr("style", "display:inline-flex;flex-direction:column").children(
    h.span.attr("style", `height:1.2em;${half("top")}`),
    h.span
      .attr(
        "style",
        [
          "height:1.2em",
          "white-space:pre",
          `padding:0 ${root.box.paddingRight ?? 0}ch 0 ${root.box.paddingLeft ?? 0}ch`,
          `background:${fill ?? "transparent"}`,
          `color:${color}`,
          `font-weight:${Match.value(has(root.text.attributes, Tui.attributeBits.bold)).pipe(
            Match.when(true, () => "700"),
            Match.orElse(() => "400")
          )}`,
          `text-decoration:${Match.value(has(root.text.attributes, Tui.attributeBits.underline)).pipe(
            Match.when(true, () => "underline"),
            Match.orElse(() => "none")
          )}`
        ].join(";")
      )
      .children(label),
    h.span.attr("style", `height:1.2em;${half("bottom")}`)
  )
}

const TerminalScreen = <Msg>(h: Html.H<Msg>, pageVars: Vars, specimens: ReadonlyArray<Specimen>) => {
  const vars = getTerminalVars({ vars: pageVars, cells: terminalCells })
  const screen = hexOf(vars["--gray-1"], "#000000")
  return Text(h.div, { mono: true, size: "1" })
    .attr(
      "style",
      `background:${screen};line-height:1.2;padding:1.2em 1ch;display:flex;flex-wrap:wrap;column-gap:1ch;row-gap:1.2em`
    )
    .children(...specimens.map((specimen) => TerminalButton(h, vars, screen, specimen)))
}

const nativeView = "display:flex;flex-direction:column;box-sizing:border-box;position:relative;flex-shrink:0"

const NativeButton = <Msg>(h: Html.H<Msg>, vars: Vars, specimen: Specimen) => {
  const { root } = getNativeStyles({
    recipe: ButtonNativeRecipe,
    theme: { vars: { base: vars, modes: {} } },
    props: { tone: specimen.tone, size: specimen.size },
    states: { disabled: specimen.disabled === true, pressed: specimen.pressed === true, active: false }
  })
  return h.div
    .attr("style", `${nativeView};${mapNativeStyleToCss({ style: root.view })}`)
    .children(h.span.attr("style", mapNativeStyleToCss({ style: root.text })).children(specimen.label))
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
          children: options.specimens.map((specimen) => NativeButton(h, options.vars, specimen))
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
