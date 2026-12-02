import type { TourModel } from "./tour.schema.ts"

export const initialTour: TourModel = { file: "", collapsed: [], theme: "shadcn", mode: "light", platformMenu: false }

export const tourTemplate = "login"

export const tourRecipes = ["button", "checkbox", "field", "separator"] as const

export const tourFolders = ["src/components/ui"] as const

export const tourTitle = "One recipe, every platform"

export const tourLead =
  "The Login template, live. Each component has one recipe and a small override per platform: pick a platform and the same template renders there. Swap the theme or the mode and it follows."

export const tourMains = {
  web: {
    name: "main.ts",
    code: `import { BrowserHost } from "@effect/ui/html"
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

export const tourReactScreens = {
  terminal: {
    name: "login.tsx",
    code: `import { useKeyboard } from "@opentui/react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Section } from "@/components/ui/section"
import { Text } from "@/components/ui/text"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

const fields = ["email", "password", "remember", "submit"] as const

type Focus = (typeof fields)[number]

const getEmailError = (email: string) => (!email.includes("@") && "Enter the email you signed up with.") || undefined

const getNext = (focus: Focus) => fields[(fields.indexOf(focus) + 1) % fields.length] ?? "email"

export const Login = ({ look }: { readonly look: Look }) => {
  const email = "ada.lovelace"
  const password = "analytical"
  const [remember, setRemember] = useState(true)
  const [focus, setFocus] = useState<Focus>("email")
  const [submitted, setSubmitted] = useState(true)
  const emailError = (submitted && getEmailError(email)) || undefined
  useKeyboard((key) => {
    if (key.name === "tab") {
      setFocus(getNext)
    }
    if (key.name === "space") {
      setRemember((on) => !on)
    }
    if (key.name === "return") {
      setSubmitted(true)
    }
  })
  return (
    <box style={{ flexDirection: "column", alignItems: "center", gap: 1, width: "100%" }}>
      <box style={{ flexDirection: "column", width: 40 }}>
        <Section look={look} surface="card" pad="4" gap="2">
          <box style={{ flexDirection: "column" }}>
            <Text look={look} weight="semibold">
              Sign in to Weft
            </Text>
            <Text look={look} tone="muted">
              Welcome back. Use your work email.
            </Text>
          </box>
          <Field
            look={look}
            label="Email"
            type="email"
            value={email}
            invalid={emailError !== undefined}
            error={emailError}
            focused={focus === "email"}
          />
          <Field look={look} label="Password" type="password" value={password} focused={focus === "password"} />
          <box style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Checkbox look={look} label="Remember me" checked={remember} focused={focus === "remember"} />
            <Text look={look} tone="accent">
              Forgot password?
            </Text>
          </box>
          <Button look={look} tone="primary" fill label="Sign in" focused={focus === "submit"} />
          <Text look={look} tone="muted">
            {\`\${"─".repeat(15)} or \${"─".repeat(15)}\`}
          </Text>
          <box style={{ flexDirection: "row", gap: 2 }}>
            <box style={{ flexGrow: 1, flexBasis: 0 }}>
              <Button look={look} fill label="GitHub" />
            </box>
            <box style={{ flexGrow: 1, flexBasis: 0 }}>
              <Button look={look} fill label="Google" />
            </box>
          </box>
          <box style={{ flexDirection: "row", gap: 1 }}>
            <Text look={look} tone="muted">
              No account yet?
            </Text>
            <Text look={look} tone="accent">
              Create one
            </Text>
          </box>
        </Section>
      </box>
      <Text look={look} tone="muted">
        tab next field space toggle ⏎ sign in ctrl+c quit
      </Text>
    </box>
  )
}`
  },
  native: {
    name: "login.tsx",
    code: `import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Separator } from "@/components/ui/separator"
import { Text } from "@/components/ui/text"
import type { Look } from "@weft/design-system/resolve-schema"
import { useState } from "react"
import { View } from "react-native"

const getEmailError = (email: string) => (!email.includes("@") && "Enter the email you signed up with.") || undefined

export const Login = ({ look }: { readonly look: Look }) => {
  const email = "ada.lovelace"
  const password = "analytical"
  const [remember, setRemember] = useState(true)
  const [submitted, setSubmitted] = useState(true)
  const emailError = (submitted && getEmailError(email)) || undefined
  return (
    <View style={{ flexDirection: "column", gap: 24, paddingTop: 24 }}>
      <View style={{ flexDirection: "column", gap: 4 }}>
        <Text look={look} size="6" weight="semibold">
          Sign in to Weft
        </Text>
        <Text look={look} size="2" tone="muted">
          Welcome back. Use your work email.
        </Text>
      </View>
      <View style={{ flexDirection: "column", gap: 16 }}>
        <Field
          look={look}
          label="Email"
          type="email"
          value={email}
          invalid={emailError !== undefined}
          error={emailError}
          focused
        />
        <Field look={look} label="Password" type="password" value={password} />
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Checkbox look={look} label="Remember me" checked={remember} onCheckedChange={setRemember} />
          <Text look={look} size="2" tone="accent">
            Forgot password?
          </Text>
        </View>
        <Button look={look} tone="primary" label="Sign in" onPress={() => setSubmitted(true)} />
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View style={{ flexGrow: 1 }}>
          <Separator look={look} />
        </View>
        <Text look={look} size="1" tone="muted">
          or
        </Text>
        <View style={{ flexGrow: 1 }}>
          <Separator look={look} />
        </View>
      </View>
      <View style={{ flexDirection: "column", gap: 12 }}>
        <Button look={look} label="Continue with GitHub" />
        <Button look={look} label="Continue with Google" />
      </View>
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 4 }}>
        <Text look={look} size="2" tone="muted">
          No account yet?
        </Text>
        <Text look={look} size="2" tone="accent">
          Create one
        </Text>
      </View>
    </View>
  )
}`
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
