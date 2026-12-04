import type { TourModel } from "./tour.schema.ts"

export const initialTour: TourModel = {
  file: "",
  collapsed: [],
  files: 0.26,
  code: 0.36,
  template: "login"
}

export const tourTemplates = [
  { wide: false, page: "login", title: "Login" },
  { wide: true, page: "dashboard", title: "Dashboard" },
  { wide: false, page: "settings", title: "Settings" },
  { wide: true, page: "checkout", title: "Checkout" },
  { wide: true, page: "inbox", title: "Inbox" },
  { wide: true, page: "kanban", title: "Kanban board" },
  { wide: true, page: "product-gallery", title: "Product gallery" },
  { wide: true, page: "file-explorer", title: "File explorer" },
  { wide: true, page: "settings-dialog", title: "Settings dialog" }
]

export const tourFolders = ["src/components/ui"] as const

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
