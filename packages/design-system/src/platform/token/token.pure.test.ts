import { assert, describe, it } from "@effect/vitest"
import * as TokenColor from "./token-color.make.ts"
describe("token groups", () => {
  it("gives each key a var() reference and keeps the group's metadata", () => {
    // Arrange
    const keys = ["surface", "accent"] as const
    // Act
    const Colors = TokenColor.make("color", keys)
    // Assert
    assert.strictEqual(Colors({ value: "accent" }), "var(--color-accent)")
    assert.strictEqual(Colors["~weft/ds/TokenGroup"].kind, "Color")
    assert.deepStrictEqual(Colors["~weft/ds/TokenGroup"].keys, ["surface", "accent"])
  })

  it("names string keys as PascalCase members, and keeps numeric keys as they are", () => {
    // Arrange
    const keys = [9, "contrast", "focus-ring"] as const
    // Act
    const Accent = TokenColor.make("accent", keys)
    // Assert
    assert.deepStrictEqual(
      [Accent[9], Accent.Contrast, Accent.FocusRing],
      ["var(--accent-9)", "var(--accent-contrast)", "var(--accent-focus-ring)"]
    )
  })
})
