import { assert, describe, it } from "@effect/vitest"
import { mapMockNodeToText, mapTuiBoxToCss, mapTuiTextToCss } from "./mock-host.pure.map.ts"

describe("mapTuiBoxToCss", () => {
  it("measures padding and size in cells: ch across, 1.2em down", () => {
    // Arrange
    const style = { flexDirection: "row", paddingLeft: 2, height: 3, backgroundColor: "#111111" }
    // Act
    const css = mapTuiBoxToCss({ style })
    // Assert
    assert.include(css, "flex-direction:row")
    assert.include(css, "padding-left:calc(2ch - 0px)")
    assert.include(css, "height:3.6em")
    assert.include(css, "background:#111111")
  })

  it("gives a border one cell, drawn as a line in its middle", () => {
    // Arrange
    const style = { border: true, borderStyle: "rounded", borderColor: "#e5484d" }
    // Act
    const css = mapTuiBoxToCss({ style })
    // Assert
    assert.include(css, "border-top:1px solid #e5484d")
    assert.include(css, "margin-top:calc(0px + 0.6em)")
    assert.include(css, "padding-left:calc(0.5ch - 1px)")
  })

  it("draws a border whenever a border colour or style is set, as OpenTUI does, even with border off", () => {
    // Arrange
    const style = { border: false, borderColor: "#ffffff" }
    // Act
    const css = mapTuiBoxToCss({ style })
    // Assert
    assert.include(css, "border-left:1px solid #ffffff")
    assert.include(css, "border-bottom:1px solid #ffffff")
  })

  it("draws only the sides a partial border lists", () => {
    // Arrange
    const style = { border: ["top", "bottom"], borderColor: "#ffffff", paddingLeft: 1 }
    // Act
    const css = mapTuiBoxToCss({ style })
    // Assert
    assert.include(css, "border-top:1px solid #ffffff")
    assert.notInclude(css, "border-left")
    assert.include(css, "padding-left:calc(1ch - 0px)")
    assert.include(css, "padding-top:calc(0.6em - 1px)")
  })

  it("draws no border on a plain box", () => {
    // Arrange
    const style = { flexDirection: "row" }
    // Act
    const css = mapTuiBoxToCss({ style })
    // Assert
    assert.notMatch(css, /border-(top|right|bottom|left):/)
  })
})

describe("mapTuiTextToCss", () => {
  it("draws bold and underline, and dims by mixing toward the background", () => {
    // Arrange
    const style = { fg: "#ffffff", attributes: 1 | 2 | 8 }
    // Act
    const css = mapTuiTextToCss({ style, background: "#000000" })
    // Assert
    assert.include(css, "color:color-mix(in srgb, #ffffff 50%, #000000)")
    assert.include(css, "font-weight:700")
    assert.include(css, "text-decoration:underline")
  })

  it("swaps the text and background colours for inverse", () => {
    // Arrange
    const style = { fg: "#ffffff", attributes: 32 }
    // Act
    const css = mapTuiTextToCss({ style, background: "#000000" })
    // Assert
    assert.include(css, "color:#000000")
    assert.include(css, "background:#ffffff")
  })
})

const leaf = (text: string) => ({ tag: "text", style: {}, props: {}, handlers: {}, children: [text] })

describe("mapTuiTextToCss wrapping", () => {
  it("wraps long text by default and clips it with wrapMode none", () => {
    // Arrange
    const background = "#000000"
    // Act
    const wrapped = mapTuiTextToCss({ style: {}, background })
    const clipped = mapTuiTextToCss({ style: { wrapMode: "none" }, background })
    // Assert
    assert.include(wrapped, "overflow-wrap:anywhere")
    assert.include(clipped, "white-space:pre")
    assert.include(clipped, "overflow:hidden")
  })
})

describe("mapMockNodeToText", () => {
  it("joins the text of every node below, so a click can name what it hit", () => {
    // Arrange
    const node = { tag: "box", style: {}, props: {}, handlers: {}, children: [leaf("●"), leaf("Express")] }
    // Act
    const text = mapMockNodeToText({ node })
    // Assert
    assert.strictEqual(text, "● Express")
  })
})
