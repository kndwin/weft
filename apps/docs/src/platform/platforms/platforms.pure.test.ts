import { assert, describe, it } from "@effect/vitest"
import { getTerminalVars } from "./platforms.pure.ts"

describe("getTerminalVars", () => {
  it("keeps the page's colours and measures lengths in cells", () => {
    // Arrange
    const vars = { "--gray-1": "#ffffff", "--spacing-2": "8px" }
    const cells = { "--spacing-2": "1px" }
    // Act
    const terminal = getTerminalVars({ vars, cells })
    // Assert
    assert.deepStrictEqual(terminal, { "--gray-1": "#ffffff", "--spacing-2": "1px" })
  })
})
