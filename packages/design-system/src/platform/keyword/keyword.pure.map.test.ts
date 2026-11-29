import { assert, describe, it } from "@effect/vitest"
import { mapKeywordToPascalCase } from "./keyword.pure.map.ts"

describe("mapKeywordToPascalCase", () => {
  it("joins kebab, snake and camel case words into one PascalCase name", () => {
    // Arrange
    const values = ["semibold", "not-allowed", "avatar_square", "focusOffset", "control2"]
    // Act
    const names = values.map((value) => mapKeywordToPascalCase({ value }))
    // Assert
    assert.deepStrictEqual(names, ["Semibold", "NotAllowed", "AvatarSquare", "FocusOffset", "Control2"])
  })
})
