import { assert, describe, it } from "@effect/vitest"
import { composeRecipe } from "./runtime.pure.ts"

const card = composeRecipe({
  runtime: {
    base: "base",
    variants: { size: { 1: "size-1", 3: "size-3" }, wide: { true: "wide", false: "narrow" } },
    defaults: { size: "1", wide: "false" },
    compound: [{ variants: { size: "3", wide: "true" }, className: "size-3-wide" }]
  }
})

describe("recipe runtime", () => {
  it("applies defaults when a prop is missing", () => {
    // Arrange
    const props = {}
    // Act
    const classes = card(props)
    // Assert
    assert.strictEqual(classes, "base size-1 narrow")
  })

  it("uses given props, booleans included", () => {
    // Arrange
    const props = { size: "3", wide: true }
    // Act
    const classes = card(props)
    // Assert
    assert.strictEqual(classes, "base size-3 wide size-3-wide")
  })

  it("ignores undefined props", () => {
    // Arrange
    const props = { size: undefined }
    // Act
    const classes = card(props)
    // Assert
    assert.strictEqual(classes, "base size-1 narrow")
  })
})
