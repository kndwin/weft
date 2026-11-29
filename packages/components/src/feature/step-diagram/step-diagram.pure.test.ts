import { assert, describe, it } from "@effect/vitest"
import { getClampedStep, getEdgeKey, getEdgePath } from "./step-diagram.pure.ts"

describe("getEdgePath", () => {
  it("draws a straight line", () => {
    // Arrange
    const input = { from: { x: 0, y: 0 }, to: { x: 10, y: 20 }, shape: "straight" as const }
    // Act
    const path = getEdgePath(input)
    // Assert
    assert.strictEqual(path, "M 0 0 L 10 20")
  })

  it("draws an elbow through the vertical midpoint", () => {
    // Arrange
    const input = { from: { x: 50, y: 10 }, to: { x: 20, y: 50 }, shape: "elbow" as const }
    // Act
    const path = getEdgePath(input)
    // Assert
    assert.strictEqual(path, "M 50 10 V 30 H 20 V 50")
  })

  it("bends an arc away from where it starts", () => {
    // Arrange
    const input = { from: { x: 50, y: 10 }, to: { x: 30, y: 90 }, shape: "arc" as const }
    // Act
    const path = getEdgePath(input)
    // Assert
    assert.strictEqual(path, "M 50 10 Q 20 38 30 90")
  })
})

describe("getEdgeKey", () => {
  it("joins the ends with an arrow", () => {
    // Arrange
    const edge = { from: "a", to: "b" }
    // Act
    const key = getEdgeKey(edge)
    // Assert
    assert.strictEqual(key, "a->b")
  })
})

describe("getClampedStep", () => {
  it("keeps the step between 0 and the count", () => {
    // Arrange
    const steps = [-1, 2, 5]
    // Act
    const clamped = steps.map((step) => getClampedStep({ step, count: 4 }))
    // Assert
    assert.deepStrictEqual(clamped, [0, 2, 4])
  })
})
