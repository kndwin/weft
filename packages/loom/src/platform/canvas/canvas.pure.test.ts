import { assert, describe, it } from "@effect/vitest"
import { composeReactRecording, getArgsAt } from "./canvas.pure.ts"

const updates = [
  { seq: 1, at: 100, patch: { checked: true }, args: { label: "A", checked: true } },
  { seq: 2, at: 500, patch: { checked: false }, args: { label: "A", checked: false } }
]

describe("composeReactRecording", () => {
  it("makes one update clip per call, with the args after it", () => {
    // Arrange
    const input = { updates, args: { label: "A", checked: false }, from: 0 }
    // Act
    const recording = composeReactRecording(input)
    // Assert
    assert.deepStrictEqual(
      recording.clips.map((clip) => [clip.seq, clip.at, clip.tag, clip.payload]),
      [
        [1, 100, "update", '{"checked":true}'],
        [2, 500, "update", '{"checked":false}']
      ]
    )
    assert.strictEqual(recording.clips[0]?.args, JSON.stringify({ label: "A", checked: true }, null, 2))
    assert.strictEqual(recording.args, JSON.stringify({ label: "A", checked: false }, null, 2))
    assert.strictEqual(recording.from, 0)
  })

  it("has no clips before the first update", () => {
    // Arrange
    const input = { updates: [], args: { label: "A" }, from: Number.MAX_SAFE_INTEGER }
    // Act
    const recording = composeReactRecording(input)
    // Assert
    assert.deepStrictEqual(recording.clips, [])
  })
})

describe("getArgsAt", () => {
  it("is the args after the last update at or before the seq, or the first args before any", () => {
    // Arrange
    const initial = { label: "A", checked: false }
    // Act
    const args = [0, 1, 2, 9].map((seq) => getArgsAt({ initial, updates, seq }))
    // Assert
    assert.deepStrictEqual(args, [
      initial,
      { label: "A", checked: true },
      { label: "A", checked: false },
      { label: "A", checked: false }
    ])
  })
})
