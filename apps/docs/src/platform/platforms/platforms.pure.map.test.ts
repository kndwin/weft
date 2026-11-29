import { assert, describe, it } from "@effect/vitest"
import { mapNativeStyleToCss } from "./platforms.pure.map.ts"

describe("mapNativeStyleToCss", () => {
  it("writes points as px and keeps unitless numbers", () => {
    // Arrange
    const style = { paddingInline: 16, borderRadius: 8, opacity: 0.5, fontWeight: "500" }
    // Act
    const css = mapNativeStyleToCss({ style })
    // Assert
    assert.strictEqual(css, "padding-inline:16px;border-radius:8px;opacity:0.5;font-weight:500")
  })

  it("quotes the font family and draws native shadow props as a box shadow", () => {
    // Arrange
    const style = {
      fontFamily: "Geist",
      borderCurve: "continuous",
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2
    }
    // Act
    const css = mapNativeStyleToCss({ style })
    // Assert
    assert.strictEqual(css, 'font-family:"Geist";box-shadow:0px 1px 2px rgba(0, 0, 0, 0.05)')
  })
})
