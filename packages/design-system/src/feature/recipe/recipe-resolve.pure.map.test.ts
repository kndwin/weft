import { assert, describe, it } from "@effect/vitest"
import { mapVarRefsToValues } from "./recipe-resolve.pure.map.ts"

describe("mapVarRefsToValues", () => {
  it("replaces var() references until none are left", () => {
    // Arrange
    const vars = { "--accent-9": "var(--violet-9)", "--violet-9": "#6e56cf" }
    // Act
    const value = mapVarRefsToValues({ value: "var(--accent-9)", vars })
    // Assert
    assert.strictEqual(value, "#6e56cf")
  })

  it("falls back to the var()'s own fallback", () => {
    // Arrange
    const vars = {}
    // Act
    const value = mapVarRefsToValues({ value: "var(--missing, 4px)", vars })
    // Assert
    assert.strictEqual(value, "4px")
  })
})
