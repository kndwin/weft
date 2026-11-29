import { assert, describe, it } from "@effect/vitest"
import { ButtonNative } from "@weft/components/button-native"
import { ButtonTui } from "@weft/components/button-tui"
import { shadcn } from "@weft/theme-shadcn"
import { shadcnTui } from "@weft/theme-shadcn/tui"
import * as MockHost from "../src/platform/mock-host/mock-host.make.ts"

describe("MockHost", () => {
  it("records a terminal button as boxes and text", () => {
    // Arrange
    const h = MockHost.make(["box", "text"])
    // Act
    const [root] = MockHost.makeTree(
      ButtonTui(h as never, { theme: shadcnTui, mode: "dark" }, { tone: "primary", label: "Save" })
    )
    // Assert
    assert.isTrue(typeof root === "object" && root.tag === "box")
    assert.include(JSON.stringify(root), "Save")
  })

  it("runs Pressable's forwards, so a native button records its view and label", () => {
    // Arrange
    const h = MockHost.make(["view", "text"])
    // Act
    const [root] = MockHost.makeTree(
      ButtonNative(h as never, { theme: shadcn, mode: "dark" }, { tone: "danger", label: "Delete" })
    )
    // Assert
    assert.isTrue(typeof root === "object" && root.tag === "view")
    assert.strictEqual(typeof root === "object" && root.props["role"], "button")
    assert.include(JSON.stringify(root), "Delete")
  })
})
