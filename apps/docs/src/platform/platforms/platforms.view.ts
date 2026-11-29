import { Button } from "@weft/components/button"
import { ButtonNativeRecipe } from "@weft/components/button-native-recipe"
import { DeviceFrame } from "@weft/components/device-frame"
import { Grid } from "@weft/components/layout/grid"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import { getNativeStyles } from "@weft/engine-native/Styles"
import { Schema } from "effect"
import terminalFrame from "../content/engine-target.frame.json?raw"
import { TerminalFrameSchema } from "../content/block.schema.ts"
import type { Vars } from "../theme/theme.schema.ts"
import { Heading } from "../ui/ui.view.ts"
import { TerminalScreen } from "../ui/blocks.view.ts"
import { mapNativeStyleToCss } from "./platforms.pure.map.ts"

const frame = Schema.decodeUnknownSync(TerminalFrameSchema)(JSON.parse(terminalFrame))

const tones = ["primary", "neutral", "danger", "ghost"] as const

const nativeView = "display:flex;flex-direction:column;box-sizing:border-box;position:relative;flex-shrink:0"

const NativeButton = <Msg>(
  h: Html.H<Msg>,
  vars: Vars,
  options: {
    readonly tone: (typeof tones)[number]
    readonly label: string
    readonly active?: boolean
    readonly disabled?: boolean
  }
) => {
  const { root } = getNativeStyles({
    recipe: ButtonNativeRecipe,
    theme: { vars: { base: vars, modes: {} } },
    props: { tone: options.tone },
    states: { active: options.active === true, disabled: options.disabled === true }
  })
  return h.div
    .attr("style", `${nativeView};${mapNativeStyleToCss({ style: root.view })}`)
    .children(h.span.attr("style", mapNativeStyleToCss({ style: root.text })).children(options.label))
}

const NativeScreen = <Msg>(h: Html.H<Msg>, vars: Vars) => [
  Text(h.div, { size: "4", weight: "semibold" }).children("Weft"),
  ...tones.map((tone) => NativeButton(h, vars, { tone, label: `${tone.charAt(0).toUpperCase()}${tone.slice(1)}` })),
  NativeButton(h, vars, { tone: "primary", label: "Pressed", active: true }),
  NativeButton(h, vars, { tone: "neutral", label: "Disabled", disabled: true })
]

export const PlatformsSection = <Msg>(h: Html.H<Msg>, vars: Vars) =>
  VStack(h.section, { gap: "4" }).children(
    Heading(h, "Platforms"),
    Text(h.p).children(
      "One Button recipe, rendered by every engine. The browser shows the live component and the terminal is a real OpenTUI render. The phones are mocked: they draw the styles @weft/engine-native resolves for the theme you've picked, in the browser rather than on a device."
    ),
    DeviceFrame(h, {
      device: "browser",
      label: "Web",
      address: "localhost:5173",
      caption: "Web · @weft/engine-html-css · live, follows the theme panel",
      children: [
        HStack(h.div, { gap: "2", wrap: true, align: "center" }).children(
          ...tones.map((tone) => Button(h, { tone, children: `${tone.charAt(0).toUpperCase()}${tone.slice(1)}` })),
          Button(h, { disabled: true, children: "Disabled" })
        )
      ]
    }),
    DeviceFrame(h, {
      device: "terminal",
      label: "Terminal",
      address: "weft — zsh — 72×10",
      caption: "Terminal · @weft/engine-tui · captured from OpenTUI with the shadcn terminal theme, dark",
      children: [TerminalScreen(h, "Text and Button in a terminal", frame)]
    }),
    Grid(h.div, { columns: "2", gap: "6", stack: true }).children(
      DeviceFrame(h, {
        device: "ios",
        label: "iOS (mocked)",
        caption: "iOS · @weft/engine-native · mocked from getNativeStyles",
        children: NativeScreen(h, vars)
      }),
      DeviceFrame(h, {
        device: "android",
        label: "Android (mocked)",
        caption: "Android · @weft/engine-native · mocked from getNativeStyles",
        children: NativeScreen(h, vars)
      })
    )
  )
