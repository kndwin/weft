import { assert, describe, it } from "@effect/vitest"
import { Option } from "effect"
import { getInstallation, getReactInstallation } from "./installation.pure.ts"

const target = { component: "SwitchTui", module: "switch-tui", specimen: { label: "Wi-Fi", checked: true } }

describe("getInstallation", () => {
  it("adds the terminal version and mounts it with OpenTUI", () => {
    // Arrange
    const input = { id: "switch", platform: "terminal" as const, target }
    // Act
    const installation = Option.getOrThrow(getInstallation(input))
    // Assert
    assert.strictEqual(installation.command, "pnpm weft add switch --platform terminal")
    assert.strictEqual(installation.importLine, 'import { Switch } from "@/components/ui/switch"')
    assert.include(installation.usage, 'Switch(h, h.props.look, { label: "Wi-Fi", checked: true })')
    assert.notInclude(installation.usage, "SwitchTui")
    assert.include(installation.usage, 'OpenTuiHost.run(App, {\n  look: { theme: shadcnTui, mode: "dark" }\n})')
  })

  it("adds the native version for iOS and Android", () => {
    // Arrange
    const native = { component: "SwitchNative", module: "switch-native", specimen: { checked: false } }
    // Act
    const installation = Option.getOrThrow(getInstallation({ id: "switch", platform: "ios", target: native }))
    // Assert
    assert.strictEqual(installation.command, "pnpm weft add switch --platform native")
    assert.strictEqual(installation.importLine, 'import { Switch } from "@/components/ui/switch"')
    assert.include(installation.usage, 'NativeApp.mount(App, { look: { theme: shadcn, mode: "dark" } })')
    assert.includeMembers([...installation.packages], ["@effect/ui-native", "react-native"])
  })

  it("has nothing for a component without that platform's version", () => {
    // Arrange
    const input = { id: "calendar", platform: "android" as const }
    // Act
    const installation = getInstallation(input)
    // Assert
    assert.isTrue(Option.isNone(installation))
  })
})

describe("getReactInstallation", () => {
  it("adds the React web version and mounts it with react-dom", () => {
    // Arrange
    const input = { id: "number-field", platform: "web" as const, specimen: { label: "Seats", disabled: true } }
    // Act
    const installation = getReactInstallation(input)
    // Assert
    assert.strictEqual(installation.command, "pnpm weft add number-field --renderer react")
    assert.strictEqual(installation.importLine, 'import { NumberField } from "@/components/ui/number-field"')
    assert.include(installation.usage, 'const App = () => <NumberField label="Seats" disabled />')
    assert.include(installation.usage, 'createRoot(document.getElementById("root")!).render(<App />)')
  })

  it("passes the look to the terminal and native versions", () => {
    // Arrange
    const platforms = ["terminal", "android"] as const
    // Act
    const [terminal, native] = platforms.map((platform) =>
      getReactInstallation({ id: "switch", platform, specimen: { checked: false } })
    )
    // Assert
    assert.strictEqual(terminal?.command, "pnpm weft add switch --platform terminal --renderer react")
    assert.include(terminal?.usage, "const App = () => <Switch look={look} checked={false} />")
    assert.include(terminal?.usage, "createRoot(await createCliRenderer()).render(<App />)")
    assert.strictEqual(native?.command, "pnpm weft add switch --platform native --renderer react")
    assert.include(native?.usage, 'AppRegistry.registerComponent("App", () => App)')
  })
})
