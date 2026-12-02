import type { TourModel } from "./tour.schema.ts"

export const initialTour: TourModel = {
  file: "",
  collapsed: [],
  theme: "shadcn",
  mode: "light",
  platformMenu: false,
  settled: "web"
}

export const tourTemplate = "login"

export const tourRecipes = ["button", "checkbox", "field", "separator"] as const

export const tourFolders = ["src/components/ui"] as const

export const tourTitle = "One recipe, every platform"

export const tourLead =
  "The Login template, live. Each component has one recipe and a small override per platform: pick a platform and the same template renders there. Swap the theme or the mode and it follows."

export const tourMains = {
  web: {
    name: "main.ts",
    code: `import { BrowserHost } from "effect/ui/html"
import { Effect, Layer } from "effect"
import Login from "./login.ts"

BrowserHost.mount(Login, {}, document.getElementById("root")!).pipe(Layer.launch, Effect.runFork)`
  },
  react: {
    name: "main.tsx",
    code: `import { createRoot } from "react-dom/client"
import { LoginCard } from "./login.tsx"

createRoot(document.getElementById("root")!).render(<LoginCard />)`
  },
  terminal: {
    name: "main.ts",
    code: `import * as OpenTuiHost from "@effect/ui-opentui/OpenTuiHost"
import { shadcnTui } from "@weft/theme-shadcn/tui"
import { Effect } from "effect"
import Login from "./login.tui.ts"

OpenTuiHost.run(Login, {
  look: { theme: shadcnTui, mode: "dark" }
}).pipe(Effect.runFork)`
  },
  native: {
    name: "index.ts",
    code: `import * as NativeApp from "@effect/ui-native/NativeApp"
import { shadcn } from "@weft/theme-shadcn"
import Login from "./login.native.ts"

NativeApp.register(
  NativeApp.mount(Login, { look: { theme: shadcn, mode: "dark" } })
)`
  }
} as const

export const tourReactMains = {
  terminal: {
    name: "main.tsx",
    code: `import { createCliRenderer } from "@opentui/core"
import { createRoot } from "@opentui/react"
import { shadcnTui } from "@weft/theme-shadcn/tui"
import { Login } from "./login.tsx"

const look = { theme: shadcnTui, mode: "dark" } as const

createRoot(await createCliRenderer()).render(<Login look={look} />)`
  },
  native: {
    name: "index.tsx",
    code: `import { shadcn } from "@weft/theme-shadcn"
import { AppRegistry } from "react-native"
import { Login } from "./login.tsx"

const look = { theme: shadcn, mode: "dark" } as const

AppRegistry.registerComponent("App", () => () => <Login look={look} />)`
  }
} as const
