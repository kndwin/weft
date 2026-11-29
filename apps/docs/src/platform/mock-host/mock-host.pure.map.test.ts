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
    assert.include(css, "border:1px solid #e5484d")
    assert.include(css, "margin:0.6em 0.5ch")
    assert.include(css, "padding-left:calc(0.5ch - 1px)")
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

describe("mapMockNodeToText", () => {
  it("joins the text of every node below, so a click can name what it hit", () => {
    // Arrange
    const leaf = (text: string) => ({ tag: "text", style: {}, props: {}, handlers: {}, children: [text] })
    const node = { tag: "box", style: {}, props: {}, handlers: {}, children: [leaf("●"), leaf("Express")] }
    // Act
    const text = mapMockNodeToText({ node })
    // Assert
    assert.strictEqual(text, "● Express")
  })
})
