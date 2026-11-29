import { assert, describe, it } from "@effect/vitest"
import { mapTerminalTextToRuns } from "./terminal.pure.map.ts"

describe("mapTerminalTextToRuns", () => {
  it("keeps plain text as one run", () => {
    // Arrange
    const input = { text: "  Save  ", fg: "#ffffff", bg: "#111111" }
    // Act
    const runs = mapTerminalTextToRuns(input)
    // Assert
    assert.deepStrictEqual(runs, [{ text: "  Save  " }])
  })

  it("draws half and quadrant blocks as cells that fill exactly", () => {
    // Arrange
    const input = { text: "▗▄▐", fg: "#e5e5e5", bg: "#111111" }
    // Act
    const runs = mapTerminalTextToRuns(input)
    // Assert
    assert.deepStrictEqual(runs, [
      {
        text: " ",
        block:
          "background-color:#111111;background-image:linear-gradient(#e5e5e5,#e5e5e5);background-size:50% 50%;background-repeat:no-repeat;background-position:right bottom"
      },
      { text: " ", block: "background:linear-gradient(to top,#e5e5e5 50%,#111111 50%)" },
      { text: " ", block: "background:linear-gradient(to left,#e5e5e5 50%,#111111 50%)" }
    ])
  })
})
