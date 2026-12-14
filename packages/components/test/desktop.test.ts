import "effect-swiftui/runtime"
import { assert, describe, it } from "@effect/vitest"
import * as Rune from "@just-be/effect-rune"
import { Gpui } from "effect-gpui"
import * as SwiftUI from "effect-swiftui"
import { HStackGpui } from "../src/feature/layout/stack-gpui.component.ts"
import { HStackRune, VStackRune } from "../src/feature/layout/stack-rune.component.ts"
import { HStackSwiftUI, VStackSwiftUI } from "../src/feature/layout/stack-swiftui.component.ts"
import { ButtonGpui } from "../src/platform/button/button-gpui.component.ts"
import { ButtonRune } from "../src/platform/button/button-rune.component.ts"
import { ButtonSwiftUI } from "../src/platform/button/button-swiftui.component.ts"
import { TextGpui } from "../src/platform/text/text-gpui.component.ts"
import { TextRune } from "../src/platform/text/text-rune.component.ts"
import { TextSwiftUI } from "../src/platform/text/text-swiftui.component.ts"

const look = {
  theme: {
    vars: {
      base: {
        "--spacing-2": "8px",
        "--spacing-3": "12px",
        "--accent-9": "#3e63dd",
        "--accent-contrast": "#ffffff",
        "--gray-11": "#646464",
        "--gray-12": "#202020",
        "--text-2": "14px",
        "--weight-medium": "500",
        "--radius-control": "6px",
        "--size-control": "32px",
        "--stroke-border": "1px"
      },
      modes: { dark: { "--accent-9": "#6e56cf", "--gray-12": "#eeeeee" } }
    }
  }
}

const runeH = Rune.vocabulary.tags as never
const gpuiH = Gpui.vocabulary.tags as never
const swiftH = SwiftUI.vocabulary.tags as never

type Built = {
  readonly elementProps: Readonly<Record<string, any>>
  readonly handlers: Readonly<Record<string, unknown>>
  readonly content?: ReadonlyArray<unknown> | undefined
}

const built = (value: unknown) => value as Built

describe("desktop components", () => {
  it("Rune: a Stack picks row or col and a Button is Rune's Kit button with the tone as its variant", () => {
    // Arrange
    const press = "Saved"
    // Act
    const row = built(HStackRune(runeH, look, { gap: "2" }))
    const column = built(VStackRune(runeH, look, {}))
    const button = built(ButtonRune(runeH, look, { label: "Save", tone: "danger", onPress: press }))
    const text = built(TextRune(runeH, look, { children: "hello", caps: true, tone: "muted" }))
    // Assert
    assert.deepStrictEqual(
      [
        row.elementProps["style"].gap,
        row.elementProps["style"].align,
        column.elementProps["style"].align,
        button.elementProps["label"],
        button.elementProps["variant"],
        Object.keys(button.handlers),
        text.elementProps["style"].color,
        text.content?.length
      ],
      [8, "center", undefined, "Save", "danger", ["press"], "#646464", 1]
    )
  })

  it("GPUI: a Button is a styled button that clicks, unless it is disabled", () => {
    // Arrange
    const press = "Saved"
    // Act
    const row = built(HStackGpui(gpuiH, look, { gap: "2" }))
    const button = built(ButtonGpui(gpuiH, look, { label: "Save", tone: "primary", onPress: press }))
    const disabled = built(ButtonGpui(gpuiH, look, { label: "Save", tone: "primary", onPress: press, disabled: true }))
    const text = built(TextGpui(gpuiH, look, { children: "hello", tone: "default" }))
    // Assert
    assert.deepStrictEqual(
      [
        row.elementProps["style"].gap,
        row.elementProps["style"].items_center,
        button.elementProps["style"].bg,
        button.elementProps["style"].cursor_pointer,
        Object.keys(button.handlers),
        Object.keys(disabled.handlers),
        disabled.elementProps["style"].opacity,
        text.elementProps["style"].text_color
      ],
      [8, true, "#3e63dd", true, ["click"], [], 0.5, "#202020"]
    )
  })

  it("SwiftUI: styles carry light and dark colours, and a Button wraps a styled label", () => {
    // Arrange
    const press = "Saved"
    // Act
    const row = built(HStackSwiftUI(swiftH, look, { gap: "2" }))
    const column = built(VStackSwiftUI(swiftH, look, { align: "start" }))
    const button = built(ButtonSwiftUI(swiftH, look, { label: "Save", tone: "primary", onPress: press }))
    const text = built(TextSwiftUI(swiftH, look, { children: "hello", tone: "default" }))
    const label = button.content?.[0] as { readonly props: Readonly<Record<string, any>> }
    // Assert
    assert.deepStrictEqual(
      [
        row.elementProps["style"],
        column.elementProps["style"],
        button.elementProps["style"].fill,
        button.elementProps["buttonStyle"],
        Object.keys(button.handlers),
        label.props["style"].foreground,
        label.props["fontWeight"],
        text.elementProps["style"].foreground
      ],
      [
        { minWidth: 0, spacing: 8, alignment: "center" },
        { minWidth: 0, spacing: 0, alignment: "leading" },
        { light: "#3e63dd", dark: "#6e56cf" },
        "plain",
        ["press"],
        { light: "#ffffff", dark: "#ffffff" },
        "medium",
        { light: "#202020", dark: "#eeeeee" }
      ]
    )
  })
})
