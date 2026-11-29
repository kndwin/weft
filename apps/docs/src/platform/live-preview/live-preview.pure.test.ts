import { assert, describe, it } from "@effect/vitest"
import {
  getCurrentPreviewState,
  getInitialPreviewState,
  getKeyedPreviewState,
  getPressedPreviewState,
  getReleasedPreviewState,
  getShownSpecimens
} from "./live-preview.pure.ts"

const switches = [
  { label: "Wi-Fi", checked: true },
  { label: "Bluetooth", checked: false, focused: true },
  { label: "Airplane mode", checked: false, disabled: true }
]

const radios = {
  label: "Size",
  value: "M",
  items: [
    { value: "S", label: "S" },
    { value: "M", label: "M" },
    { value: "L", label: "L", disabled: true }
  ]
}

describe("getInitialPreviewState", () => {
  it("starts focus on the specimen the showcase marks focused", () => {
    // Arrange
    const specimens = switches
    // Act
    const state = getInitialPreviewState({ specimens })
    // Assert
    assert.strictEqual(state.focus, 1)
    assert.deepStrictEqual(state.hidden, [])
  })
})

describe("getCurrentPreviewState", () => {
  it("starts over when the specimens no longer line up with the state", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: switches.slice(0, 1) })
    // Act
    const current = getCurrentPreviewState({ state, specimens: switches })
    // Assert
    assert.strictEqual(current.specimens.length, 3)
  })
})

describe("getPressedPreviewState", () => {
  it("flips a switch and moves focus to it", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: switches })
    // Act
    const next = getPressedPreviewState({
      state,
      interaction: { kind: "flip", key: "checked" },
      index: 0,
      texts: ["●"]
    })
    // Assert
    assert.strictEqual(next.specimens[0]?.["checked"], false)
    assert.strictEqual(next.focus, 0)
  })

  it("leaves a disabled specimen alone", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: switches })
    // Act
    const next = getPressedPreviewState({ state, interaction: { kind: "flip", key: "checked" }, index: 2, texts: [] })
    // Assert
    assert.strictEqual(next, state)
  })

  it("clears indeterminate when a checkbox is checked", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: [{ label: "Some", checked: false, indeterminate: true }] })
    // Act
    const next = getPressedPreviewState({ state, interaction: { kind: "flip", key: "checked" }, index: 0, texts: [] })
    // Assert
    assert.deepStrictEqual(next.specimens[0], { label: "Some", checked: true, indeterminate: false })
  })

  it("picks the item whose label is the smallest text around the click", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: [radios] })
    // Act
    const next = getPressedPreviewState({
      state,
      interaction: { kind: "pick" },
      index: 0,
      texts: ["○", "○ S", "Size ● M ○ S ○ L"]
    })
    // Assert
    assert.strictEqual(next.specimens[0]?.["value"], "S")
    assert.strictEqual(next.specimens[0]?.["focused"], "S")
  })

  it("ignores a click on a disabled item or on text naming several items", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: [radios] })
    // Act
    const disabled = getPressedPreviewState({ state, interaction: { kind: "pick" }, index: 0, texts: ["L"] })
    const group = getPressedPreviewState({ state, interaction: { kind: "pick" }, index: 0, texts: ["Size S M"] })
    // Assert
    assert.strictEqual(disabled.specimens[0]?.["value"], "M")
    assert.strictEqual(group.specimens[0]?.["value"], "M")
  })

  it("toggles an item in and out of a multiple value, and the parent toggles them all", () => {
    // Arrange
    const group = {
      parentLabel: "All notifications",
      value: ["email"],
      items: [
        { value: "email", label: "Email" },
        { value: "push", label: "Push" }
      ]
    }
    const state = getInitialPreviewState({ specimens: [group] })
    const interaction = { kind: "multi", parent: "parentLabel" } as const
    // Act
    const push = getPressedPreviewState({ state, interaction, index: 0, texts: ["Push"] })
    const all = getPressedPreviewState({ state, interaction, index: 0, texts: ["☐ All notifications"] })
    const none = getPressedPreviewState({ state: all, interaction, index: 0, texts: ["All notifications"] })
    // Assert
    assert.deepStrictEqual(push.specimens[0]?.["value"], ["email", "push"])
    assert.deepStrictEqual(all.specimens[0]?.["value"], ["email", "push"])
    assert.deepStrictEqual(none.specimens[0]?.["value"], [])
  })

  it("opens a closed list, then picks an item and closes it", () => {
    // Arrange
    const select = {
      value: null,
      items: [
        { value: "apple", label: "Apple" },
        { value: "banana", label: "Banana" }
      ]
    }
    const interaction = { kind: "list", key: "open" } as const
    const state = getInitialPreviewState({ specimens: [select] })
    // Act
    const opened = getPressedPreviewState({ state, interaction, index: 0, texts: ["Choose ▾"] })
    const picked = getPressedPreviewState({ state: opened, interaction, index: 0, texts: ["Banana"] })
    // Assert
    assert.strictEqual(opened.specimens[0]?.["open"], true)
    assert.strictEqual(opened.specimens[0]?.["highlighted"], "apple")
    assert.strictEqual(picked.specimens[0]?.["value"], "banana")
    assert.strictEqual(picked.specimens[0]?.["open"], false)
  })

  it("counts presses, shows the button pressed, and the release lets it go", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: [{ label: "Save" }] })
    // Act
    const once = getPressedPreviewState({ state, interaction: { kind: "press" }, index: 0, texts: ["Save"] })
    const twice = getPressedPreviewState({ state: once, interaction: { kind: "press" }, index: 0, texts: ["Save"] })
    const released = getReleasedPreviewState({ state: twice, index: 0 })
    // Assert
    assert.strictEqual(twice.specimens[0]?.["pressed"], true)
    assert.strictEqual(twice.note, "Pressed “Save” 2×")
    assert.strictEqual(released.specimens[0]?.["pressed"], false)
  })

  it("steps a slider down on its filled part and up on the rest", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: [{ label: "Volume", value: 40 }] })
    // Act
    const down = getPressedPreviewState({ state, interaction: { kind: "range" }, index: 0, texts: ["━━━━"] })
    const up = getPressedPreviewState({ state, interaction: { kind: "range" }, index: 0, texts: ["──────"] })
    const label = getPressedPreviewState({ state, interaction: { kind: "range" }, index: 0, texts: ["Volume"] })
    // Assert
    assert.strictEqual(label.specimens[0]?.["value"], 40)
    assert.strictEqual(down.specimens[0]?.["value"], 30)
    assert.strictEqual(up.specimens[0]?.["value"], 50)
  })

  it("hides a dialog on an action or the close glyph, and a press brings it back", () => {
    // Arrange
    const dialog = { title: "Invite", actions: [{ label: "Cancel" }, { label: "Send invite" }] }
    const state = getInitialPreviewState({ specimens: [dialog] })
    // Act
    const body = getPressedPreviewState({ state, interaction: { kind: "dismiss" }, index: 0, texts: ["Invite"] })
    const closed = getPressedPreviewState({ state, interaction: { kind: "dismiss" }, index: 0, texts: ["✕"] })
    const back = getPressedPreviewState({ state: closed, interaction: { kind: "dismiss" }, index: 0, texts: [] })
    // Assert
    assert.deepStrictEqual(body.hidden, [])
    assert.deepStrictEqual(closed.hidden, [0])
    assert.deepStrictEqual(back.hidden, [])
  })
})

describe("getKeyedPreviewState", () => {
  it("moves focus with Tab past disabled specimens and lets it leave at the end", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: switches })
    // Act
    const back = getKeyedPreviewState({ state, interaction: { kind: "flip" }, key: "Tab", shift: true })
    const out = getKeyedPreviewState({ state, interaction: { kind: "flip" }, key: "Tab", shift: false })
    // Assert
    assert.strictEqual(back?.focus, 0)
    assert.strictEqual(out, undefined)
  })

  it("flips the focused switch on Space", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: switches })
    // Act
    const next = getKeyedPreviewState({ state, interaction: { kind: "flip" }, key: " ", shift: false })
    // Assert
    assert.strictEqual(next?.specimens[1]?.["checked"], true)
  })

  it("moves the selection with the arrows when it follows focus, skipping disabled items", () => {
    // Arrange
    const state = { ...getInitialPreviewState({ specimens: [radios] }), focus: 0 }
    // Act
    const next = getKeyedPreviewState({
      state,
      interaction: { kind: "pick", follow: true },
      key: "ArrowRight",
      shift: false
    })
    // Assert
    assert.strictEqual(next?.specimens[0]?.["value"], "S")
  })

  it("moves only the focus with the arrows otherwise, and Enter selects", () => {
    // Arrange
    const tabs = {
      value: "a",
      tabs: [
        { value: "a", label: "A" },
        { value: "b", label: "B" }
      ]
    }
    const state = { ...getInitialPreviewState({ specimens: [tabs] }), focus: 0 }
    const interaction = { kind: "pick", items: "tabs" } as const
    // Act
    const moved = getKeyedPreviewState({ state, interaction, key: "ArrowRight", shift: false })
    const chosen = getKeyedPreviewState({ state: moved!, interaction, key: "Enter", shift: false })
    // Assert
    assert.strictEqual(moved?.specimens[0]?.["value"], "a")
    assert.strictEqual(moved?.specimens[0]?.["focused"], "b")
    assert.strictEqual(chosen?.specimens[0]?.["value"], "b")
  })

  it("types into a text field and deletes with Backspace", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: [{ label: "Name", value: "Ad", focused: true }] })
    // Act
    const typed = getKeyedPreviewState({ state, interaction: { kind: "text" }, key: "a", shift: false })
    const deleted = getKeyedPreviewState({
      state: typed!,
      interaction: { kind: "text" },
      key: "Backspace",
      shift: false
    })
    // Assert
    assert.strictEqual(typed?.specimens[0]?.["value"], "Ada")
    assert.strictEqual(deleted?.specimens[0]?.["value"], "Ad")
  })

  it("steps a slider with the arrows within its range", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: [{ label: "Volume", value: 95, focused: true }] })
    // Act
    const next = getKeyedPreviewState({ state, interaction: { kind: "range" }, key: "ArrowRight", shift: false })
    // Assert
    assert.strictEqual(next?.specimens[0]?.["value"], 100)
  })

  it("leaves keys it has no use for to the page", () => {
    // Arrange
    const state = getInitialPreviewState({ specimens: switches })
    // Act
    const next = getKeyedPreviewState({ state, interaction: { kind: "flip" }, key: "x", shift: false })
    // Assert
    assert.strictEqual(next, undefined)
  })
})

describe("getShownSpecimens", () => {
  it("draws the focus ring only on the focused specimen", () => {
    // Arrange
    const state = { ...getInitialPreviewState({ specimens: switches }), focus: 0 }
    // Act
    const shown = getShownSpecimens({ state, interaction: { kind: "flip" } })
    // Assert
    assert.deepStrictEqual(
      shown.map((specimen) => specimen["focused"]),
      [true, false, false]
    )
  })

  it("focuses the current item of a focused group", () => {
    // Arrange
    const state = { ...getInitialPreviewState({ specimens: [radios] }), focus: 0 }
    // Act
    const shown = getShownSpecimens({ state, interaction: { kind: "pick" } })
    // Assert
    assert.strictEqual(shown[0]?.["focused"], "M")
  })
})
