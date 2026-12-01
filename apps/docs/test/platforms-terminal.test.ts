import { UiSchema } from "@effect/ui"
import { OpenTui } from "@effect/ui-opentui"
import { OpenTuiTest } from "@effect/ui-opentui/testing"
import { assert, describe, expect, it } from "@effect/vitest"
import { shadcnTui } from "@weft/theme-shadcn/tui"
import { Effect, Schema } from "effect"
import * as MockHost from "../src/platform/mock-host/mock-host.make.ts"
import type { MockNode } from "../src/platform/mock-host/mock-host.schema.ts"
import type { PlatformEntry } from "../src/platform/platforms/platforms.schema.ts"
import { collectVisibleLabels, entries } from "./platforms.fixture.ts"

const look = { theme: shadcnTui, mode: "dark" }

const rows = entries.filter(({ entry }) => entry.tui !== undefined)

const makeGallery = (entry: PlatformEntry) =>
  OpenTui.component({
    name: "Gallery",
    model: Schema.Struct({}),
    message: UiSchema.TaggedEnum({ Noop: {} })
  }).make({
    init: () => ({}),
    update: { Noop: ($) => $.model },
    view: (h) =>
      h.box
        .style({
          flexDirection: entry.layout,
          flexWrap: "wrap",
          alignItems: "flex-start",
          columnGap: 2,
          rowGap: 1,
          paddingX: 2,
          paddingY: 1
        })
        .children(
          ...entry.showcase.map(
            (specimen) => entry.tui?.render(h as never, look, specimen) as ReturnType<typeof h.box.children>
          )
        )
  })

const trimFrame = (frame: string) =>
  `${frame
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trimEnd()}\n`

const borderKeys = ["borderColor", "borderStyle", "focusedBorderColor", "customBorderChars"]

const collectImplicitBorders = (nodes: ReadonlyArray<MockNode | string>): ReadonlyArray<string> =>
  nodes.flatMap((node) => {
    if (typeof node === "string") {
      return []
    }
    const own = [node]
      .filter((n) => n.tag === "box" && n.style["border"] !== true && !Array.isArray(n.style["border"]))
      .filter((n) => borderKeys.some((key) => n.style[key] !== undefined))
      .map((n) => JSON.stringify(n).slice(0, 100))
    return [...own, ...collectImplicitBorders(node.children)]
  })

describe("Terminal components on the real OpenTUI renderer", () => {
  it("finds the catalog entries", () => {
    // Arrange
    const ids = rows.map(({ id }) => id)
    // Act
    const hasButton = ids.includes("button")
    // Assert
    assert.isTrue(hasButton)
  })

  for (const { id, entry } of rows) {
    it.effect(`${id} mounts its showcase and draws its labels`, () =>
      Effect.gen(function* () {
        // Arrange
        const app = yield* OpenTuiTest.mount(makeGallery(entry), {}, { width: 80, height: 48 })
        // Act
        const frame = app.captureFrame()
        // Assert
        yield* Effect.promise(() => expect(trimFrame(frame)).toMatchFileSnapshot(`./__frames__/${id}.txt`))
        const flat = frame.replace(/\s+/g, " ")
        for (const label of entry.showcase.flatMap(collectVisibleLabels)) {
          assert.include(flat, label.replace(/\s+/g, " "), `${id}: "${label}" is not on screen`)
        }
      }).pipe(Effect.scoped)
    )

    it(`${id} draws a border only where it asks for one`, () => {
      // Arrange
      const h = MockHost.make(["box", "text"])
      // Act
      const implicit = entry.showcase.flatMap((specimen) =>
        collectImplicitBorders(MockHost.makeTree(entry.tui?.render(h as never, look, specimen)))
      )
      // Assert
      assert.deepStrictEqual(implicit, [], `${id}: OpenTUI draws a border on any box with a border colour or style`)
    })
  }
})
