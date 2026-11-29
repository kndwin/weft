import { assert, describe, it } from "@effect/vitest"
import { isHexColor } from "./customize.pure.predicate.ts"

describe("isHexColor", () => {
  it("accepts a six digit hex colour and nothing else", () => {
    // Arrange
    const values = ["#3d63dd", "#3D63DD", "blue", "#fff", null]
    // Act
    const results = values.map((value) => isHexColor({ value }))
    // Assert
    assert.deepStrictEqual(results, [true, true, false, false, false])
  })
})
