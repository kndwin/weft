import { assert, describe, it } from "@effect/vitest"
import {
  mapPathToRecipeFile,
  mapPathToSourcePath,
  mapSourcesToRenames,
  mapSourceToImports,
  mapSourceToRecipeSource
} from "./recipe.pure.map.ts"

describe("mapPathToRecipeFile", () => {
  it("drops .component and names the contract and scales", () => {
    // Arrange
    const paths = [
      "src/platform/button/button.component.ts",
      "src/platform/button/button.component.recipe.ts",
      "src/platform/token/contract.token.ts",
      "src/platform/scale/scales.schema.ts"
    ]
    // Act
    const files = paths.map((path) => mapPathToRecipeFile({ path }))
    // Assert
    assert.deepStrictEqual(files, ["button.ts", "button.component.recipe.ts", "tokens.ts", "scales.ts"])
  })

  it("names terminal and native components like their web version", () => {
    // Arrange
    const paths = [
      "src/platform/button/button-tui.component.ts",
      "src/platform/button/button-native.component.ts",
      "src/feature/date/date-field-tui.component.ts",
      "src/platform/button/button.component.recipe.tui.ts"
    ]
    // Act
    const files = paths.map((path) => mapPathToRecipeFile({ path }))
    // Assert
    assert.deepStrictEqual(files, ["button.ts", "button.ts", "date-field.ts", "button.component.recipe.tui.ts"])
  })
})

describe("mapPathToRecipeFile for desktop", () => {
  it("names Rune, GPUI and SwiftUI components like their web version", () => {
    // Arrange
    const paths = [
      "src/platform/button/button-rune.component.ts",
      "src/platform/button/button-gpui.component.ts",
      "src/feature/layout/stack-swiftui.component.ts",
      "src/platform/button/button.component.recipe.swiftui.ts"
    ]
    // Act
    const files = paths.map((path) => mapPathToRecipeFile({ path }))
    // Assert
    assert.deepStrictEqual(files, ["button.ts", "button.ts", "stack.ts", "button.component.recipe.swiftui.ts"])
  })
})

describe("mapPathToRecipeFile for React", () => {
  it("names React components and looms like the Effect UI web ones, as .tsx", () => {
    // Arrange
    const paths = [
      "src/feature/checkbox/checkbox-react.component.tsx",
      "src/feature/checkbox/checkbox-react-tui.component.tsx",
      "src/feature/checkbox/checkbox-react-native.component.tsx",
      "src/feature/checkbox/checkbox-react.loom.tsx"
    ]
    // Act
    const files = paths.map((path) => mapPathToRecipeFile({ path }))
    // Assert
    assert.deepStrictEqual(files, ["checkbox.tsx", "checkbox.tsx", "checkbox.tsx", "checkbox.loom.tsx"])
  })
})

describe("mapSourcesToRenames", () => {
  it("drops the platform suffix from a variant's components and options", () => {
    // Arrange
    const sources = {
      "src/platform/button/button-tui.component.ts": [
        "export type ButtonTuiOptions = {}",
        "export const ButtonTui = () => null"
      ].join("\n"),
      "src/feature/menu/menu-native.component.ts": "export const MenuPopupNative = () => null",
      "src/platform/button/button.component.recipe.tui.ts": "export const ButtonTuiRecipe = {}",
      "src/platform/button/button.component.ts": "export const Button = () => null"
    }
    // Act
    const renames = mapSourcesToRenames({ sources })
    // Assert
    assert.deepStrictEqual(renames, {
      ButtonTuiOptions: "ButtonOptions",
      ButtonTui: "Button",
      MenuPopupNative: "MenuPopup"
    })
  })
})

describe("mapSourcesToRenames for desktop", () => {
  it("drops the Rune, GPUI and SwiftUI suffixes from components and options", () => {
    // Arrange
    const sources = {
      "src/platform/button/button-rune.component.ts": "export const ButtonRune = () => null",
      "src/feature/layout/stack-gpui.component.ts": "export const HStackGpui = () => null",
      "src/platform/text/text-swiftui.component.ts": "export type TextSwiftUIOptions = {}"
    }
    // Act
    const renames = mapSourcesToRenames({ sources })
    // Assert
    assert.deepStrictEqual(renames, { ButtonRune: "Button", HStackGpui: "HStack", TextSwiftUIOptions: "TextOptions" })
  })
})

describe("mapSourcesToRenames for React", () => {
  it("drops the React suffixes from components and looms", () => {
    // Arrange
    const sources = {
      "src/feature/checkbox/checkbox-react.component.tsx": "export const CheckboxReact = () => null",
      "src/feature/checkbox/checkbox-react-tui.component.tsx": "export const CheckboxReactTui = () => null",
      "src/feature/menu/menu-react-native.component.tsx": "export const MenuPopupReactNative = () => null",
      "src/feature/checkbox/checkbox-react.loom.tsx": "export const CheckboxReactLoom = {}"
    }
    // Act
    const renames = mapSourcesToRenames({ sources })
    // Assert
    assert.deepStrictEqual(renames, {
      CheckboxReact: "Checkbox",
      CheckboxReactTui: "Checkbox",
      MenuPopupReactNative: "MenuPopup",
      CheckboxReactLoom: "CheckboxLoom"
    })
  })
})

describe("mapSourceToImports", () => {
  it("resolves relative imports and skips packages", () => {
    // Arrange
    const source = [
      'import { Recipe } from "@weft/design-system/recipe"',
      'import { ButtonBaseRecipe } from "./button.component.recipe.ts"',
      'import { Colors } from "../../platform/token/contract.token.ts"'
    ].join("\n")
    // Act
    const imports = mapSourceToImports({ path: "src/feature/dialog/dialog.component.ts", source })
    // Assert
    assert.deepStrictEqual(imports, [
      "src/feature/dialog/button.component.recipe.ts",
      "src/platform/token/contract.token.ts"
    ])
  })
})

describe("mapSourceToRecipeSource", () => {
  it("points relative imports at the flat copies", () => {
    // Arrange
    const source = [
      'import { Recipe } from "@weft/design-system/recipe"',
      'import { Button } from "../../platform/button/button.component.ts"',
      'import { Colors } from "../../platform/token/contract.token.ts"'
    ].join("\n")
    // Act
    const recipe = mapSourceToRecipeSource({ path: "src/feature/dialog/dialog.component.ts", source, renames: {} })
    // Assert
    assert.strictEqual(
      recipe,
      [
        'import { Recipe } from "@weft/design-system/recipe"',
        'import { Button } from "./button.ts"',
        'import { Colors } from "./tokens.ts"'
      ].join("\n")
    )
  })
})

describe("mapSourceToRecipeSource renames", () => {
  it("renames variant components and points at their plain files", () => {
    // Arrange
    const source = [
      'import type { OpenTui } from "@effect/ui-opentui"',
      'import { ButtonTui, type ButtonTuiOptions } from "../../platform/button/button-tui.component.ts"',
      'import { DialogTuiRecipe } from "./dialog.component.recipe.tui.ts"',
      "export const DialogTui = (h: OpenTui.H<never>, options: ButtonTuiOptions) => ButtonTui(h, options)"
    ].join("\n")
    const renames = { ButtonTui: "Button", ButtonTuiOptions: "ButtonOptions", DialogTui: "Dialog" }
    // Act
    const recipe = mapSourceToRecipeSource({ path: "src/feature/dialog/dialog-tui.component.ts", source, renames })
    // Assert
    assert.strictEqual(
      recipe,
      [
        'import type { OpenTui } from "@effect/ui-opentui"',
        'import { Button, type ButtonOptions } from "./button.ts"',
        'import { DialogTuiRecipe } from "./dialog.component.recipe.tui.ts"',
        "export const Dialog = (h: OpenTui.H<never>, options: ButtonOptions) => Button(h, options)"
      ].join("\n")
    )
  })
})

describe("mapPathToSourcePath", () => {
  it("finds the source behind a published dist file", () => {
    // Arrange
    const paths = ["dist/platform/button/button.component.js", "src/shadcn.theme.ts"]
    // Act
    const sources = paths.map((path) => mapPathToSourcePath({ path }))
    // Assert
    assert.deepStrictEqual(sources, ["src/platform/button/button.component.ts", "src/shadcn.theme.ts"])
  })
})
