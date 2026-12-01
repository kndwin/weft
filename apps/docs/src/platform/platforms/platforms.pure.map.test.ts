import { assert, describe, it } from "@effect/vitest"
import { mapNativeStyleToCss, mapSpecimensToSource } from "./platforms.pure.map.ts"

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

describe("mapSpecimensToSource", () => {
  it("writes a terminal component with the same names as web", () => {
    // Arrange
    const specimens = [
      { tone: "primary", label: "Save" },
      { label: "Cancel", focused: true }
    ]
    // Act
    const source = mapSpecimensToSource({
      component: "ButtonTui",
      module: "button-tui",
      name: "ButtonTones",
      layout: "row",
      native: false,
      specimens
    })
    // Assert
    assert.strictEqual(
      source,
      [
        'import * as OpenTui from "@effect/ui-opentui/OpenTui"',
        'import { Button } from "@/components/ui/button"',
        'import { LookSchema } from "@weft/design-system/resolve-schema"',
        'import { Schema } from "effect"',
        "",
        "export default OpenTui.component({",
        '  name: "ButtonTones",',
        "  props: Schema.Struct({ look: LookSchema }),",
        "  model: Schema.Struct({}),",
        "  message: Schema.Never",
        "}).make({",
        "  init: () => ({}),",
        "  view: (h) => {",
        "    const { look } = h.props",
        '    return h.box.style({ flexDirection: "row", gap: 1 }).children(',
        '      Button(h, look, { tone: "primary", label: "Save" }),',
        '      Button(h, look, { label: "Cancel", focused: true })',
        "    )",
        "  }",
        "})"
      ].join("\n")
    )
  })

  it("writes a native component, and breaks long calls over lines", () => {
    // Arrange
    const specimens = [{ value: 40, label: "Uploading the quarterly report", items: ["a", "b"] }]
    // Act
    const source = mapSpecimensToSource({
      component: "ProgressNative",
      module: "progress-native",
      layout: "column",
      native: true,
      specimens
    })
    // Assert
    assert.include(source, "export default Native.component({")
    assert.include(source, 'h.view.style({ flexDirection: "column", gap: 12 }).children(')
    assert.include(
      source,
      [
        "      Progress(h, look, {",
        "        value: 40,",
        '        label: "Uploading the quarterly report",',
        '        items: ["a", "b"]',
        "      })"
      ].join("\n")
    )
  })

  it("writes nested children as calls to their own components, and imports them", () => {
    // Arrange
    const specimens = [
      {
        trigger: "View options",
        children: [{ component: "switch", props: { label: "Compact rows", checked: false } }]
      }
    ]
    const renderers = {
      popover: { component: "PopoverTui", module: "popover-tui" },
      switch: { component: "SwitchTui", module: "switch-tui" }
    }
    // Act
    const source = mapSpecimensToSource({
      component: "PopoverTui",
      module: "popover-tui",
      layout: "column",
      native: false,
      specimens,
      renderers
    })
    // Assert
    assert.include(
      source,
      'import { Popover } from "@/components/ui/popover"\nimport { Switch } from "@/components/ui/switch"'
    )
    assert.include(
      source,
      [
        "      Popover(h, look, {",
        '        trigger: "View options",',
        "        children: [",
        '          Switch(h, look, { label: "Compact rows", checked: false })',
        "        ]",
        "      })"
      ].join("\n")
    )
  })

  it("spreads React Native's vertical and horizontal padding over both sides", () => {
    // Arrange
    const style = { paddingVertical: 8, marginHorizontal: 4 }
    // Act
    const css = mapNativeStyleToCss({ style })
    // Assert
    assert.strictEqual(css, "padding-top:8px;padding-bottom:8px;margin-left:4px;margin-right:4px")
  })
})
