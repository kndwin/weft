import { assert, describe, it } from "@effect/vitest"
import { getNativeStyles } from "@weft/engine-native/styles"
import { shadcn } from "@weft/theme-shadcn"
import { ButtonNativeRecipe } from "../../../packages/components/src/platform/button/button.component.recipe.native.ts"

describe("Button through the native engine", () => {
  it("resolves the shadcn web theme into React Native styles", () => {
    // Arrange
    const input = { recipe: ButtonNativeRecipe, theme: shadcn, mode: "dark", props: { tone: "primary" as const } }
    // Act
    const { root } = getNativeStyles(input)
    // Assert
    assert.deepStrictEqual(root, {
      view: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        borderWidth: 1,
        borderStyle: "solid",
        borderRadius: 8,
        borderCurve: "continuous",
        flexDirection: "row",
        backgroundColor: "#e5e5e5",
        borderColor: "#e5e5e5",
        height: 36,
        paddingInline: 16
      },
      text: { fontFamily: "Geist", fontSize: 14, fontWeight: "500", textDecorationLine: "none", color: "#171717" },
      dropped: ["whiteSpace", "transitionDuration"]
    })
  })

  it("shows the active state while pressed", () => {
    // Arrange
    const input = {
      recipe: ButtonNativeRecipe,
      theme: shadcn,
      mode: "dark",
      props: { tone: "primary" as const },
      states: { active: true }
    }
    // Act
    const { root } = getNativeStyles(input)
    // Assert
    assert.strictEqual(root.view["opacity"], 0.85)
  })
})
