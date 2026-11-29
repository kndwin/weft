import { Button } from "@weft/components/button"
import { ButtonNativeRecipe } from "@weft/components/button-native-recipe"
import { CodeBlock } from "@weft/components/code-block"
import { DeviceFrame } from "@weft/components/device-frame"
import { Center } from "@weft/components/layout/center"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Tabs } from "@weft/components/tabs"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import type { Input } from "@effect/ui/View"
import { getNativeStyles } from "@weft/engine-native/Styles"
import { Schema } from "effect"
import buttonRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.ts?raw"
import buttonWebRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.web.ts?raw"
import buttonTuiRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.tui.ts?raw"
import buttonNativeRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.native.ts?raw"
import terminalFrame from "../content/engine-target.frame.json?raw"
import { TerminalFrameSchema } from "../content/block.schema.ts"
import type { Vars } from "../theme/theme.schema.ts"
import { TerminalScreen } from "../ui/blocks.view.ts"
import { PlatformsDef } from "./platforms.define.ts"
import { mapNativeStyleToCss } from "./platforms.pure.map.ts"
import { PlatformsMessageSchema } from "./platforms.schema.ts"

const frame = Schema.decodeUnknownSync(TerminalFrameSchema)(JSON.parse(terminalFrame))

const tones = ["primary", "neutral", "danger", "ghost"] as const
const labelOf = (tone: string) => `${tone.charAt(0).toUpperCase()}${tone.slice(1)}`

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
  ...tones.map((tone) => NativeButton(h, vars, { tone, label: labelOf(tone) })),
  NativeButton(h, vars, { tone: "primary", label: "Pressed", active: true }),
  NativeButton(h, vars, { tone: "neutral", label: "Disabled", disabled: true })
]

const Recipe = <Msg>(h: Html.H<Msg>, key: string, override: { readonly name: string; readonly code: string }) =>
  CodeBlock(h, {
    key: `recipe-${key}`,
    code: override.code,
    files: [override, { name: "button.component.recipe.ts", code: buttonRecipe }],
    lineNumbers: true,
    collapsible: true
  })

export const view = PlatformsDef.view((h, platform) => {
  const vars = h.props.vars
  const panel = (
    key: string,
    preview: Input<typeof PlatformsMessageSchema.Type, unknown>,
    override: { readonly name: string; readonly code: string }
  ) => [VStack(h.div, { gap: "4" }).children(preview, Recipe(h, key, override))]
  return Tabs(h, {
    key: "platform-tabs",
    label: "Platform",
    value: platform,
    onSelect: ({ value }) => PlatformsMessageSchema.Picked({ value }),
    tabs: [
      {
        value: "web",
        label: "Web",
        content: panel(
          "web",
          DeviceFrame(h, {
            device: "browser",
            label: "Web",
            caption: "@weft/engine-html-css · live, follows the theme panel",
            children: [
              HStack(h.div, { gap: "2", wrap: true, align: "center", justify: "center" }).children(
                ...tones.map((tone) => Button(h, { tone, children: labelOf(tone) })),
                Button(h, { disabled: true, children: "Disabled" })
              )
            ]
          }),
          { name: "button.component.recipe.web.ts", code: buttonWebRecipe }
        )
      },
      {
        value: "terminal",
        label: "Terminal",
        content: panel(
          "terminal",
          DeviceFrame(h, {
            device: "terminal",
            label: "Terminal",
            caption: "@weft/engine-tui · captured from OpenTUI, shadcn terminal theme, dark",
            children: [TerminalScreen(h, "Button in a terminal", frame)]
          }),
          { name: "button.component.recipe.tui.ts", code: buttonTuiRecipe }
        )
      },
      {
        value: "ios",
        label: "iOS",
        content: panel(
          "ios",
          Center(h.div).children(
            DeviceFrame(h, {
              device: "ios",
              label: "iOS (mocked)",
              caption: "@weft/engine-native · mocked in the browser from getNativeStyles",
              children: NativeScreen(h, vars)
            })
          ),
          { name: "button.component.recipe.native.ts", code: buttonNativeRecipe }
        )
      },
      {
        value: "android",
        label: "Android",
        content: panel(
          "android",
          Center(h.div).children(
            DeviceFrame(h, {
              device: "android",
              label: "Android (mocked)",
              caption: "@weft/engine-native · mocked in the browser from getNativeStyles",
              children: NativeScreen(h, vars)
            })
          ),
          { name: "button.component.recipe.native.ts", code: buttonNativeRecipe }
        )
      }
    ]
  })
})

export const PlatformsIntro = <Msg>(h: Html.H<Msg>) =>
  Text(h.p, { tone: "muted" }).children(
    "One recipe, an override per engine. The phones are mocked: they draw the styles @weft/engine-native resolves for your theme, in the browser."
  )
