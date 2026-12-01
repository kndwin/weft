import { assert, describe, it } from "@effect/vitest"
import { make } from "../src/feature/classes/effect-ui-style.make.ts"

const element = {
  added: [] as Array<string | false | null | undefined>,
  class(...tokens: ReadonlyArray<string | false | null | undefined>) {
    this.added.push(...tokens)
    return this
  }
}

describe("make", () => {
  it("applies a compiled recipe's root classes for the given props, then the caller's", () => {
    // Arrange
    const recipe = {
      kit: "Box" as const,
      variants: { pad: { values: ["1", "3"], default: "1" } },
      slots: { root: (p?: Readonly<Record<string, unknown>>) => `Box_root Box_pad_${String(p?.["pad"] ?? "1")}` }
    }
    const Box = make<"Box", { readonly pad?: "1" | "3" }>(recipe)
    element.added.length = 0
    // Act
    const out = Box(element, { pad: "3", class: "extra" })
    // Assert
    assert.deepStrictEqual(out.added, ["Box_root Box_pad_3", "extra"])
  })
})
