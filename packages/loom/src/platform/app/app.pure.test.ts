import { assert, describe, it } from "@effect/vitest"
import { getLook, getSelected } from "./app.pure.ts"
import type { LoomSearch } from "../route/route.schema.ts"

const search: LoomSearch = {
  story: "",
  scenario: "",
  theme: "",
  mode: "light",
  view: "app",
  width: "",
  follow: "off"
}

const route = (patch: Partial<LoomSearch>) => ({
  _tag: "Loom" as const,
  params: { "*": "__weft/loom" },
  search: { ...search, ...patch }
})

const looms = [
  { title: "Select", scenarios: ["opens"], file: "src/select.loom.ts", sketch: false, modified: 5 },
  { title: "Pricing A", scenarios: [], file: "src/pricing.sketch.loom.ts", sketch: true, modified: 9 },
  { title: "Pricing B", scenarios: [], file: "src/pricing.sketch.loom.ts", sketch: true, modified: 9 },
  { title: "Old idea", scenarios: [], file: "src/old.sketch.loom.ts", sketch: true, modified: 2 }
]

describe("getSelected", () => {
  it("opens the story and scenario in the address", () => {
    // Arrange
    const input = { looms, route: route({ story: "Select", scenario: "opens" }) }
    // Act
    const selected = getSelected(input)
    // Assert
    assert.deepStrictEqual(selected, { title: "Select", scenario: "opens" })
  })

  it("falls back to the first loom, and drops a scenario the loom doesn't have", () => {
    // Arrange
    const inputs = [
      { looms, route: route({ story: "Missing" }) },
      { looms, route: route({ story: "Select", scenario: "missing" }) }
    ]
    // Act
    const selected = inputs.map((input) => getSelected(input))
    // Assert
    assert.deepStrictEqual(selected, [
      { title: "Select", scenario: "" },
      { title: "Select", scenario: "" }
    ])
  })

  it("follows the last loom in the most recently saved sketch file", () => {
    // Arrange
    const input = { looms, route: route({ story: "Select", follow: "sketches" }) }
    // Act
    const selected = getSelected(input)
    // Assert
    assert.deepStrictEqual(selected, { title: "Pricing B", scenario: "" })
  })
})

describe("getLook", () => {
  it("uses the address's theme and mode, and stays light for a theme with no dark mode", () => {
    // Arrange
    const themes = [
      { name: "brand", modes: ["dark"] },
      { name: "flat", modes: [] }
    ]
    // Act
    const looks = [
      getLook({ themes, theme: "brand", route: route({ mode: "dark" }) }),
      getLook({ themes, theme: "brand", route: route({ theme: "flat", mode: "dark" }) })
    ]
    // Assert
    assert.deepStrictEqual(looks, [
      { theme: "brand", mode: "dark" },
      { theme: "flat", mode: "light" }
    ])
  })
})
