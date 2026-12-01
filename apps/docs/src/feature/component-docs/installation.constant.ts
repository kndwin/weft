export const uiModule = "@/components/ui"

export const terminalInstallation = {
  flag: "terminal",
  packages: ["@effect/ui-opentui", "@opentui/core", "@weft/engine-tui"],
  imports: [
    'import * as OpenTui from "@effect/ui-opentui/OpenTui"',
    'import * as OpenTuiHost from "@effect/ui-opentui/OpenTuiHost"',
    'import { shadcnTui } from "@weft/theme-shadcn/tui"',
    'import { LookSchema } from "@weft/design-system/resolve-schema"',
    'import { Effect, Schema } from "effect"'
  ],
  theme: "shadcnTui",
  define: "OpenTui.component",
  mount: ["OpenTuiHost.run(App, {", '  look: { theme: shadcnTui, mode: "dark" }', "}).pipe(Effect.runFork)"]
} as const

export const nativeInstallation = {
  flag: "native",
  packages: ["@effect/ui-native", "react-native", "@weft/engine-native"],
  imports: [
    'import * as Native from "@effect/ui-native/Native"',
    'import * as NativeApp from "@effect/ui-native/NativeApp"',
    'import { shadcn } from "@weft/theme-shadcn"',
    'import { LookSchema } from "@weft/design-system/resolve-schema"',
    'import { Schema } from "effect"'
  ],
  theme: "shadcn",
  define: "Native.component",
  mount: ["NativeApp.register(", '  NativeApp.mount(App, { look: { theme: shadcn, mode: "dark" } })', ")"]
} as const

export const reactWebInstallation = {
  flag: "",
  packages: ["react", "react-dom", "@base-ui/react"],
  imports: ['import { createRoot } from "react-dom/client"'],
  mount: ['createRoot(document.getElementById("root")!).render(<App />)']
} as const

export const reactTerminalInstallation = {
  flag: " --platform terminal",
  packages: ["@opentui/react", "@opentui/core", "@weft/engine-tui"],
  imports: [
    'import { createCliRenderer } from "@opentui/core"',
    'import { createRoot } from "@opentui/react"',
    'import { shadcnTui } from "@weft/theme-shadcn/tui"'
  ],
  look: 'const look = { theme: shadcnTui, mode: "dark" } as const',
  mount: ["createRoot(await createCliRenderer()).render(<App />)"]
} as const

export const reactNativeInstallation = {
  flag: " --platform native",
  packages: ["react-native", "@weft/engine-native"],
  imports: ['import { AppRegistry } from "react-native"', 'import { shadcn } from "@weft/theme-shadcn"'],
  look: 'const look = { theme: shadcn, mode: "dark" } as const',
  mount: ['AppRegistry.registerComponent("App", () => App)']
} as const

export const reactWebUsage: Readonly<Record<string, string>> = {
  button: `import { Button, ButtonLink } from "@/components/ui/button"

export const Toolbar = ({ saving, onSave }: { saving: boolean; onSave: () => void }) => (
  <div>
    <Button tone="primary" loading={saving} onClick={onSave}>
      Save
    </Button>
    <Button tone="neutral">Cancel</Button>
    <Button tone="ghost" size="1" label="More actions">
      ⋯
    </Button>
    <ButtonLink tone="ghost" href="/help">
      Help
    </ButtonLink>
  </div>
)`
}
