export const uiModule = "@/components/ui"

export const terminalInstallation = {
  flag: "terminal",
  packages: ["@effect/ui-opentui", "@opentui/core", "@weft/engine-tui"],
  imports: [
    'import * as OpenTui from "@effect/ui-opentui/OpenTui"',
    'import * as OpenTuiHost from "@effect/ui-opentui/OpenTuiHost"',
    'import { shadcnTui } from "@weft/theme-shadcn/tui"',
    'import { LookSchema } from "@weft/design-system/ResolveSchema"',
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
    'import { LookSchema } from "@weft/design-system/ResolveSchema"',
    'import { Schema } from "effect"'
  ],
  theme: "shadcn",
  define: "Native.component",
  mount: ["NativeApp.register(", '  NativeApp.mount(App, { look: { theme: shadcn, mode: "dark" } })', ")"]
} as const
