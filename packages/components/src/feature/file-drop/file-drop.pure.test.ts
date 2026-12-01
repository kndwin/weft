import { assert, describe, it } from "@effect/vitest"
import { getFileDropBatch } from "./file-drop.pure.ts"

describe("file drop", () => {
  it("picks accepted files", () => {
    // Arrange
    const files = [{ name: "beach.png", type: "image/png" }]
    // Act
    const batch = getFileDropBatch({ files, accept: ["image/*"] })
    // Assert
    assert.deepStrictEqual(batch, { picked: files, rejected: [], reason: null })
  })

  it("rejects the whole batch when single and several arrive", () => {
    // Arrange
    const files = [
      { name: "beach.png", type: "image/png" },
      { name: "dunes.png", type: "image/png" }
    ]
    // Act
    const batch = getFileDropBatch({ files, multiple: false })
    // Assert
    assert.deepStrictEqual(batch, { picked: [], rejected: files, reason: "too-many-files" })
  })

  it("splits a mixed batch by type", () => {
    // Arrange
    const photo = { name: "beach.png", type: "image/png" }
    const note = { name: "notes.txt", type: "text/plain" }
    // Act
    const batch = getFileDropBatch({ files: [photo, note], accept: ["image/*"], multiple: true })
    // Assert
    assert.deepStrictEqual(batch, { picked: [photo], rejected: [note], reason: "invalid-type" })
  })

  it("ignores a drop while disabled", () => {
    // Arrange
    const files = [{ name: "beach.png", type: "image/png" }]
    // Act
    const batch = getFileDropBatch({ files, disabled: true })
    // Assert
    assert.deepStrictEqual(batch, { picked: [], rejected: [], reason: null })
  })
})
