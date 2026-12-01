import { assert, describe, it } from "@effect/vitest"
import { isFileAccepted } from "./file-drop.pure.predicate.ts"

describe("file drop predicates", () => {
  it("accepts any file without accept tokens", () => {
    // Arrange
    const file = { name: "notes.txt", type: "text/plain" }
    // Act
    const accepted = isFileAccepted({ file })
    // Assert
    assert.isTrue(accepted)
  })

  it("accepts a type prefix", () => {
    // Arrange
    const file = { name: "beach.png", type: "image/png" }
    // Act
    const accepted = isFileAccepted({ file, accept: ["image/*"] })
    // Assert
    assert.isTrue(accepted)
  })

  it("accepts an extension without case", () => {
    // Arrange
    const file = { name: "BEACH.PNG", type: "" }
    // Act
    const accepted = isFileAccepted({ file, accept: [".png"] })
    // Assert
    assert.isTrue(accepted)
  })

  it("rejects another type", () => {
    // Arrange
    const file = { name: "notes.txt", type: "text/plain; charset=utf-8" }
    // Act
    const accepted = isFileAccepted({ file, accept: ["image/*"] })
    // Assert
    assert.isFalse(accepted)
  })
})
