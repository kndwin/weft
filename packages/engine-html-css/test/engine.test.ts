import { assert, describe, it } from "@effect/vitest"
import { Card, untouched } from "./fixtures/card.style.fixture.ts"

type Compiled = { readonly name: string; readonly classes: { readonly root: (p?: object) => string } }

describe("engine-html-css", () => {
  it("compiles an export through the adapter into class functions", () => {
    // Arrange
    const card = Card as unknown as Compiled
    // Act
    const size1 = card.classes.root()
    const size3 = card.classes.root({ size: "3" })
    // Assert
    assert.strictEqual(card.name, "Card")
    assert.match(size1, /Card_root.* .*size_1/)
    assert.match(size3, /size_3/)
    assert.notMatch(size3, /size_1/)
  })

  it("leaves exports the adapter ignores alone", () => {
    // Arrange
    const value = untouched
    // Act
    const passedThrough = value === 42
    // Assert
    assert.strictEqual(passedThrough, true)
  })
})
