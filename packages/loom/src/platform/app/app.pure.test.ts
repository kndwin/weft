import { assert, describe, it } from "@effect/vitest"
import { getLook, getRenderers, getSelected, getSidebarLooms } from "./app.pure.ts"
import type { LoomSearch } from "../route/route.schema.ts"

const search: LoomSearch = {
  story: "",
  scenario: "",
  renderer: "effect-ui",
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
  {
    title: "Select",
    renderer: "effect-ui" as const,
    scenarios: ["opens"],
    file: "src/select.loom.ts",
    sketch: false,
    modified: 5
  },
  {
    title: "Pricing A",
    renderer: "effect-ui" as const,
    scenarios: [],
    file: "src/pricing.sketch.loom.ts",
    sketch: true,
    modified: 9
  },
  {
    title: "Pricing B",
    renderer: "effect-ui" as const,
    scenarios: [],
    file: "src/pricing.sketch.loom.ts",
    sketch: true,
    modified: 9
  },
  {
    title: "Old idea",
    renderer: "effect-ui" as const,
    scenarios: [],
    file: "src/old.sketch.loom.ts",
    sketch: true,
    modified: 2
  }
]

const mixed = [
  {
    title: "Checkbox",
    renderer: "react" as const,
    scenarios: ["checks"],
    file: "src/checkbox-react.loom.tsx",
    sketch: false,
    modified: 1
  },
  {
    title: "Checkbox",
    renderer: "effect-ui" as const,
    scenarios: ["checks", "ignores enter"],
    file: "src/checkbox.loom.ts",
    sketch: false,
    modified: 1
  },
  {
    title: "Slider",
    renderer: "react" as const,
    scenarios: [],
    file: "src/slider-react.loom.tsx",
    sketch: false,
    modified: 1
  }
]

describe("getSelected", () => {
  it("opens the story and scenario in the address", () => {
    // Arrange
    const input = { looms, route: route({ story: "Select", scenario: "opens" }) }
    // Act
    const selected = getSelected(input)
    // Assert
    assert.deepStrictEqual(selected, { title: "Select", scenario: "opens", renderer: "effect-ui" })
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
      { title: "Select", scenario: "", renderer: "effect-ui" },
      { title: "Select", scenario: "", renderer: "effect-ui" }
    ])
  })

  it("follows the last loom in the most recently saved sketch file", () => {
    // Arrange
    const input = { looms, route: route({ story: "Select", follow: "sketches" }) }
    // Act
    const selected = getSelected(input)
    // Assert
    assert.deepStrictEqual(selected, { title: "Pricing B", scenario: "", renderer: "effect-ui" })
  })

  it("picks the loom by title and renderer, and falls back to the title's other renderer", () => {
    // Arrange
    const inputs = [
      { looms: mixed, route: route({ story: "Checkbox", scenario: "ignores enter" }) },
      { looms: mixed, route: route({ story: "Checkbox", scenario: "ignores enter", renderer: "react" }) },
      { looms: mixed, route: route({ story: "Slider" }) },
      { looms: mixed, route: route({}) }
    ]
    // Act
    const selected = inputs.map((input) => getSelected(input))
    // Assert
    assert.deepStrictEqual(selected, [
      { title: "Checkbox", scenario: "ignores enter", renderer: "effect-ui" },
      { title: "Checkbox", scenario: "", renderer: "react" },
      { title: "Slider", scenario: "", renderer: "react" },
      { title: "Checkbox", scenario: "", renderer: "effect-ui" }
    ])
  })
})

describe("getSidebarLooms", () => {
  it("lists each title once, as the given renderer's loom when it has one", () => {
    // Arrange
    const renderers = ["effect-ui", "react"] as const
    // Act
    const sidebars = renderers.map((renderer) =>
      getSidebarLooms({ looms: mixed, renderer }).map((loom) => `${loom.title}:${loom.renderer}`)
    )
    // Assert
    assert.deepStrictEqual(sidebars, [
      ["Checkbox:effect-ui", "Slider:react"],
      ["Checkbox:react", "Slider:react"]
    ])
  })
})

describe("getRenderers", () => {
  it("lists a title's renderers, Effect UI first", () => {
    // Arrange
    const titles = ["Checkbox", "Slider", "Missing"]
    // Act
    const renderers = titles.map((title) => getRenderers({ looms: mixed, title }))
    // Assert
    assert.deepStrictEqual(renderers, [["effect-ui", "react"], ["react"], []])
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
