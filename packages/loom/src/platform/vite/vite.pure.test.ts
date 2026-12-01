import { assert, describe, it } from "@effect/vitest"
import { getEntrySource, getExportOrder, getGlobBase, getPageHtml, getIsSketch } from "./vite.pure.ts"

describe("getGlobBase", () => {
  it("is the folders before the first wildcard", () => {
    // Arrange
    const glob = "../../packages/components/src/**/*.loom.ts"
    // Act
    const base = getGlobBase({ glob })
    // Assert
    assert.strictEqual(base, "../../packages/components/src")
  })
})

describe("getEntrySource", () => {
  it("imports the config and every Loom each loom file exports, and mounts the viewer", () => {
    // Arrange
    const input = {
      config: "/app/weft.config.ts",
      files: [
        {
          path: "/app/src/select.loom.ts",
          name: "src/select.loom.ts",
          sketch: false,
          modified: 1,
          exports: ["SelectLoom"]
        }
      ]
    }
    // Act
    const source = getEntrySource(input)
    // Assert
    assert.include(source, 'import config from "/@fs/app/weft.config.ts"')
    assert.include(source, 'import * as loom0 from "/@fs/app/src/select.loom.ts"')
    assert.include(source, "BrowserHost.mount(App")
    assert.include(source, 'file: "src/select.loom.ts", sketch: false, modified: 1, order: ["SelectLoom"]')
  })

  it("starts with no themes when there's no config", () => {
    // Arrange
    const input = { config: null, files: [] }
    // Act
    const source = getEntrySource(input)
    // Assert
    assert.include(source, "const config = { themes: [], loom: {} }")
  })
})

describe("getExportOrder", () => {
  it("lists the Loom.make exports in the order they're written", () => {
    // Arrange
    const source = "export const Second = Loom.make({})\nconst helper = 1\nexport const First = Loom.make({})"
    // Act
    const order = getExportOrder({ source })
    // Assert
    assert.deepStrictEqual(order, ["Second", "First"])
  })
})

describe("getIsSketch", () => {
  it("is true for .sketch.loom.ts files only", () => {
    // Arrange
    const paths = ["/app/src/pricing.sketch.loom.ts", "/app/src/select.loom.ts"]
    // Act
    const sketches = paths.map((path) => getIsSketch({ path }))
    // Assert
    assert.deepStrictEqual(sketches, [true, false])
  })
})

describe("getPageHtml", () => {
  it("loads the entry as a module", () => {
    // Arrange
    const entry = "/@id/__x00__virtual:weft/loom"
    // Act
    const html = getPageHtml({ entry })
    // Assert
    assert.include(html, '<script type="module" src="/@id/__x00__virtual:weft/loom"></script>')
  })
})
