import { effectVersion, tsconfig, viteConfig, weftBase, weftConfig } from "@weft/cli/templates"
import {
  CodeBlockSchema,
  type ContentSection,
  NoticeBlockSchema,
  TextBlockSchema
} from "../../platform/content/block.schema.ts"

const release: string = import.meta.env["VITE_WEFT_RELEASE"]

export const appPackage = `{
  "name": "my-app",
  "private": true,
  "type": "module",
  "scripts": { "dev": "vite", "build": "vite build" }
}`

export const pnpmWorkspace = "blockExoticSubdeps: false"

export const cliCommand = `pnpm add -D ${weftBase}/cli@${release}
pnpm weft install`

export const dryRunCommand = "pnpm weft install --dry-run"

export const addCommand = "pnpm weft add button text stack layout"

export const listCommand = "pnpm weft add"

export const uiTree = `src/components/ui/
  tokens.ts                       the token contract
  scales.ts                       sizes and tones shared by components
  button.ts                       import { Button } from "@/components/ui/button"
  button.component.recipe.ts      its portable look, as typed data
  button.component.recipe.web.ts  what only the web does, merged in
  button.parts.constant.ts        ui-kit parts and states it styles
  button.loom.ts                  its playground and scenarios in Loom
  text.ts  stack.ts  layout.ts  …`

export const terminalCommand = `pnpm add @opentui/core @effect/ui-opentui@${effectVersion} ${weftBase}/engine-tui@${release}
pnpm weft add switch --platform terminal`

export const nativeCommand = `pnpm add react-native @effect/ui-native@${effectVersion} ${weftBase}/engine-native@${release}
pnpm weft add switch --platform native`

export const platformsConfig = `platforms: ["web", "terminal", "native"]`

export const themeCommand = "pnpm weft theme shadcn --name brand"

export const themeFile = `import { Tokens } from "./components/ui/tokens.ts"
import * as Theme from "@weft/design-system/theme"
import { Layer } from "effect"

export const brand = Theme.make(Tokens, {
  name: "brand",
  default: true,
  layer: Layer.mergeAll(
    Layer.succeed(Tokens.Accent, {
      1: "#fdfcfe",
      // …2 to 8, a Radix-style scale
      9: "#6e56cf",
      10: "#654dc4",
      11: "#6550b9",
      12: "#2f265f",
      contrast: "#ffffff"
    }),
    // …Gray, Danger and the hue scales, Spacing, Size, Radius, Font and the rest of the contract
  ),
  modes: {
    dark: Layer.succeed(Tokens.Accent, { /* the scale in dark */ })
  }
})`

export const mainFile = `import "./brand.theme.ts"
import { BrowserHost } from "effect/ui/html"
import { Effect, Layer } from "effect"
import { App } from "./app.component.ts"

const root = document.getElementById("root")!
BrowserHost.mount(App, {}, root).pipe(Layer.launch, Effect.runFork)`

export const appFile = `import { Button } from "@/components/ui/button"
import { Layout, LayoutContent } from "@/components/ui/layout"
import { VStack } from "@/components/ui/stack"
import { Text } from "@/components/ui/text"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"

const Msg = UiSchema.TaggedEnum({ Pressed: {} })

export const App = Html.component({ name: "App", model: Schema.Number, message: Msg }).make({
  init: () => 0,
  update: { Pressed: ($) => $.model + 1 },
  view: (h, count) =>
    Layout(h.div).children(
      LayoutContent(h.main).children(
        VStack(h.div, { gap: "3", align: "start" }).children(
          Text(h.h1, { size: "6", weight: "semibold" }).children("Hello, Weft"),
          Button(h, { tone: "primary", onPress: Msg.Pressed(), children: \`Pressed \${count} times\` })
        )
      )
    )
})`

export const indexFile = `<!doctype html>
<html lang="en">
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>`

export const devCommand = "pnpm dev"

export const reactInstallCommand = `pnpm add -D ${weftBase}/cli@${release}
pnpm weft install --renderer react`

export const reactMainFile = `import "./brand.theme.ts"
import { createRoot } from "react-dom/client"
import { App } from "./app.tsx"

createRoot(document.getElementById("root")!).render(<App />)`

export const reactAppFile = `import { Button } from "@/components/ui/button"
import { Layout, LayoutContent } from "@/components/ui/layout"
import { VStack } from "@/components/ui/stack"
import { Text } from "@/components/ui/text"
import { useState } from "react"

export const App = () => {
  const [count, setCount] = useState(0)
  return (
    <Layout>
      <LayoutContent as="main">
        <VStack gap="3" align="start">
          <Text as="h1" size="6" weight="semibold">Hello, Weft</Text>
          <Button tone="primary" onClick={() => setCount(count + 1)}>Pressed {count} times</Button>
        </VStack>
      </LayoutContent>
    </Layout>
  )
}`

const text = (value: string) => TextBlockSchema.make({ text: value })

export const getStartedNotice = NoticeBlockSchema.make({
  text: "Weft isn't on npm yet. Releases come from pkg.pr.new, and weft install sets that up."
})

export const getStartedSteps: ReadonlyArray<ContentSection> = [
  {
    heading: "Create your app",
    blocks: [
      text("Start from an empty folder with this package.json."),
      CodeBlockSchema.make({ code: appPackage, title: "package.json", language: "plain" }),
      text(
        "Weft's packages come from pkg.pr.new URLs, and pnpm 11 blocks a package installed from a URL from pulling in more of them. Allow it in pnpm-workspace.yaml. npm, Bun and pnpm 10 don't need this."
      ),
      CodeBlockSchema.make({ code: pnpmWorkspace, title: "pnpm-workspace.yaml", language: "plain" }),
      text(
        "Add the CLI and let it install Effect (which includes Effect UI), the design system, the web engine, the Vite plugin, Loom and TypeScript, pinned to one release. Add --dry-run to preview."
      ),
      CodeBlockSchema.make({ code: cliCommand, language: "shell" }),
      text(
        "It also writes weft.config.ts, vite.config.ts and tsconfig.json if they're missing. Existing files are kept."
      ),
      CodeBlockSchema.make({ code: weftConfig, title: "weft.config.ts", collapsible: true }),
      CodeBlockSchema.make({ code: viteConfig, title: "vite.config.ts", collapsible: true }),
      CodeBlockSchema.make({ code: tsconfig, title: "tsconfig.json", language: "plain", collapsible: true }),
      text("Using React? Pick React under Renderer in the top bar, and these steps switch to React.")
    ]
  },
  {
    heading: "Add components",
    blocks: [
      text(
        "weft add copies each component and everything it imports into src/components/ui, with imports pointed at your copies. Run it with no names to list them all. Existing files are kept unless you pass --overwrite."
      ),
      CodeBlockSchema.make({ code: addCommand, language: "shell" }),
      CodeBlockSchema.make({ code: uiTree, language: "plain" }),
      text(
        "Each component's loom file comes too: in pnpm dev, open /__weft/loom to try it with live props and replay its scenarios. Pass --no-loom to skip them."
      ),
      CodeBlockSchema.make({ code: listCommand, language: "shell" })
    ]
  },
  {
    heading: "Add other platforms",
    blocks: [
      text("Web is the default. For a terminal, add OpenTUI and the terminal engine, then pass --platform terminal."),
      CodeBlockSchema.make({ code: terminalCommand, language: "shell" }),
      text("For iOS and Android, add React Native and the native engine, then pass --platform native."),
      CodeBlockSchema.make({ code: nativeCommand, language: "shell" }),
      text(
        'Each version keeps the web name: switch.ts exports Switch, so you write import { Switch } from "@/components/ui/switch" and call Switch(h, look, { … }) on every platform.'
      ),
      text(
        "Or list them in weft.config.ts, and weft add copies every version. With more than one platform, the terminal and native copies go in src/components/ui/terminal and src/components/ui/native."
      ),
      CodeBlockSchema.make({ code: platformsConfig, title: "weft.config.ts" })
    ]
  },
  {
    heading: "Create your theme",
    blocks: [
      text(
        "weft theme copies shadcn, astryx or a brand theme such as linear into your app under your name. Or design one in the Theme panel and copy its command from Theming. A missing token or bad value fails the build."
      ),
      CodeBlockSchema.make({ code: themeCommand, language: "shell" }),
      CodeBlockSchema.make({ code: themeFile, title: "src/brand.theme.ts", collapsible: true })
    ]
  },
  {
    heading: "Mount and render",
    blocks: [
      text("Importing the theme adds its CSS variables."),
      CodeBlockSchema.make({ code: indexFile, title: "index.html", language: "plain" }),
      CodeBlockSchema.make({ code: mainFile, title: "src/main.ts" }),
      CodeBlockSchema.make({ code: appFile, title: "src/app.component.ts", lineNumbers: true }),
      CodeBlockSchema.make({ code: devCommand, language: "shell" })
    ]
  },
  {
    heading: "Make it yours",
    blocks: [
      text('Edit any recipe and the CSS rebuilds. Set data-mode="dark" on an element to switch everything inside it.')
    ]
  }
]

export const reactWeftConfig = `import * as WeftConfig from "@weft/cli/weft-config"

export default WeftConfig.make({
  paths: { ui: "src/components/ui", themes: "src" },
  platforms: ["web"],
  renderer: "react"
})
`

export const reactUiTree = `src/components/ui/
  tokens.ts                       the token contract
  scales.ts                       sizes and tones shared by components
  button.tsx                      import { Button } from "@/components/ui/button"
  button.component.recipe.ts      its portable look, as typed data
  button.component.recipe.web.ts  what only the web does, merged in
  button.parts.constant.ts        the parts and states it styles
  button.loom.tsx                 its playground and scenarios in Loom
  text.tsx  stack.tsx  layout.tsx …`

export const reactTerminalCommand = `pnpm add @opentui/core @opentui/react ${weftBase}/engine-tui@${release}
pnpm weft add switch --platform terminal`

export const reactNativeCommand = `pnpm add react-native ${weftBase}/engine-native@${release}
pnpm weft add switch --platform native`

export const reactIndexFile = `<!doctype html>
<html lang="en">
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`

export const reactGetStartedSteps: ReadonlyArray<ContentSection> = [
  {
    heading: "Create your app",
    blocks: [
      text("Start from an empty folder with this package.json."),
      CodeBlockSchema.make({ code: appPackage, title: "package.json", language: "plain" }),
      text(
        "Weft's packages come from pkg.pr.new URLs, and pnpm 11 blocks a package installed from a URL from pulling in more of them. Allow it in pnpm-workspace.yaml. npm, Bun and pnpm 10 don't need this."
      ),
      CodeBlockSchema.make({ code: pnpmWorkspace, title: "pnpm-workspace.yaml", language: "plain" }),
      text(
        "Add the CLI and let it install React, Base UI, Effect, the design system, the web engine, the Vite plugin, Loom and TypeScript, pinned to one release. Add --dry-run to preview."
      ),
      CodeBlockSchema.make({ code: reactInstallCommand, language: "shell" }),
      text(
        'It also writes weft.config.ts with renderer: "react", vite.config.ts and tsconfig.json if they\'re missing. Existing files are kept.'
      ),
      CodeBlockSchema.make({ code: reactWeftConfig, title: "weft.config.ts", collapsible: true }),
      CodeBlockSchema.make({ code: viteConfig, title: "vite.config.ts", collapsible: true }),
      CodeBlockSchema.make({ code: tsconfig, title: "tsconfig.json", language: "plain", collapsible: true })
    ]
  },
  {
    heading: "Add components",
    blocks: [
      text(
        "weft add copies each component's React version and everything it imports into src/components/ui, with imports pointed at your copies. The web ones wrap Base UI. Run it with no names to list them all. Existing files are kept unless you pass --overwrite."
      ),
      CodeBlockSchema.make({ code: addCommand, language: "shell" }),
      CodeBlockSchema.make({ code: reactUiTree, language: "plain" }),
      text(
        "Each component's React loom comes too: in pnpm dev, open /__weft/loom to try it with live props and replay its scenarios. Pass --no-loom to skip them."
      ),
      CodeBlockSchema.make({ code: listCommand, language: "shell" })
    ]
  },
  {
    heading: "Add other platforms",
    blocks: [
      text(
        "Web is the default. For a terminal, add OpenTUI's React renderer and the terminal engine, then pass --platform terminal."
      ),
      CodeBlockSchema.make({ code: reactTerminalCommand, language: "shell" }),
      text("For iOS and Android, add React Native and the native engine, then pass --platform native."),
      CodeBlockSchema.make({ code: reactNativeCommand, language: "shell" }),
      text(
        'Each version keeps the web name: switch.tsx exports Switch, so you write import { Switch } from "@/components/ui/switch" and render <Switch look={look} … /> on every platform.'
      ),
      text(
        "Or list them in weft.config.ts, and weft add copies every version. With more than one platform, the terminal and native copies go in src/components/ui/terminal and src/components/ui/native."
      ),
      CodeBlockSchema.make({ code: platformsConfig, title: "weft.config.ts" })
    ]
  },
  {
    heading: "Create your theme",
    blocks: [
      text(
        "weft theme copies shadcn, astryx or a brand theme such as linear into your app under your name. Or design one in the Theme panel and copy its command from Theming. A missing token or bad value fails the build."
      ),
      CodeBlockSchema.make({ code: themeCommand, language: "shell" }),
      CodeBlockSchema.make({ code: themeFile, title: "src/brand.theme.ts", collapsible: true })
    ]
  },
  {
    heading: "Mount and render",
    blocks: [
      text("Importing the theme adds its CSS variables."),
      CodeBlockSchema.make({ code: reactIndexFile, title: "index.html", language: "plain" }),
      CodeBlockSchema.make({ code: reactMainFile, title: "src/main.tsx" }),
      CodeBlockSchema.make({ code: reactAppFile, title: "src/app.tsx", lineNumbers: true }),
      CodeBlockSchema.make({ code: devCommand, language: "shell" })
    ]
  },
  {
    heading: "Make it yours",
    blocks: [
      text('Edit any recipe and the CSS rebuilds. Set data-mode="dark" on an element to switch everything inside it.')
    ]
  }
]
