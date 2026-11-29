import { assert, describe, it } from "@effect/vitest"
import { Option } from "effect"
import { getInstallation } from "./installation.pure.ts"

const target = { component: "SwitchTui", module: "switch-tui", specimen: { label: "Wi-Fi", checked: true } }

describe("getInstallation", () => {
  it("adds the terminal version and mounts it with OpenTUI", () => {
    // Arrange
    const input = { id: "switch", platform: "terminal" as const, target }
    // Act
    const installation = Option.getOrThrow(getInstallation(input))
    // Assert
    assert.strictEqual(installation.command, "pnpm weft add switch --platform terminal")
    assert.strictEqual(installation.importLine, 'import { SwitchTui } from "@/components/ui/switch-tui"')
    assert.include(installation.usage, 'SwitchTui(h, look, { label: "Wi-Fi", checked: true })')
    assert.include(installation.usage, "OpenTuiHost.run(App, {})")
  })

  it("adds the native version for iOS and Android", () => {
    // Arrange
    const native = { component: "SwitchNative", module: "switch-native", specimen: { checked: false } }
    // Act
    const installation = Option.getOrThrow(getInstallation({ id: "switch", platform: "ios", target: native }))
    // Assert
    assert.strictEqual(installation.command, "pnpm weft add switch --platform native")
    assert.include(installation.usage, "NativeApp.register(NativeApp.mount(App, {}))")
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
