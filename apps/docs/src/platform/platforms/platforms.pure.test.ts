import { assert, describe, it } from "@effect/vitest"
import { getChildSpecimens, getRecipeFiles, getTerminalVars } from "./platforms.pure.ts"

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

describe("getRecipeFiles", () => {
  const sources = {
    "/src/platform/button/button.component.recipe.ts": "base",
    "/src/platform/button/button.component.recipe.tui.ts": "tui",
    "/src/feature/switch/switch.component.recipe.ts": "switch"
  }

  it("puts the platform's override first, then the base recipe", () => {
    // Arrange
    const input = { recipe: "button", platform: "terminal" as const, sources }
    // Act
    const files = getRecipeFiles(input)
    // Assert
    assert.deepStrictEqual(files, [
      { name: "button.component.recipe.tui.ts", code: "tui" },
      { name: "button.component.recipe.ts", code: "base" }
    ])
  })

  it("falls back to the base recipe when the platform has no override", () => {
    // Arrange
    const input = { recipe: "switch", platform: "ios" as const, sources }
    // Act
    const files = getRecipeFiles(input)
    // Assert
    assert.deepStrictEqual(files, [{ name: "switch.component.recipe.ts", code: "switch" }])
  })
})

describe("getChildSpecimens", () => {
  it("keeps the children that name a component and its props", () => {
    // Arrange
    const specimen = {
      legend: "Billing",
      children: [{ component: "field", props: { label: "Company" } }, "loose text", { label: "no component" }]
    }
    // Act
    const children = getChildSpecimens({ specimen })
    // Assert
    assert.deepStrictEqual(children, [{ component: "field", props: { label: "Company" } }])
  })

  it("gives none when the specimen has no children", () => {
    // Arrange
    const specimen = { trigger: "Share" }
    // Act
    const children = getChildSpecimens({ specimen })
    // Assert
    assert.deepStrictEqual(children, [])
  })
})
