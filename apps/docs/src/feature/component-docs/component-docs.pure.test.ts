import { assert, describe, it } from "@effect/vitest"
import { getInstallationSection, getLoomSection, getReactSections } from "./component-docs.pure.ts"

describe("getInstallationSection", () => {
  it("installs with weft add and shows the recipe and its web override as they land in your app", () => {
    // Arrange
    const page = {
      id: "switch",
      area: "Components" as const,
      section: "Components" as const,
      title: "Switch",
      lead: "",
      recipe: 'import * as Tokens from "../../platform/token/contract.token.ts"',
      recipeFile: "packages/components/src/feature/switch/switch.component.recipe.ts",
      webRecipe: 'import { SwitchBaseRecipe } from "./switch.component.recipe.ts"',
      webRecipeFile: "packages/components/src/feature/switch/switch.component.recipe.web.ts"
    }
    // Act
    const section = getInstallationSection({ page })
    // Assert
    assert.deepStrictEqual(
      section.blocks.filter((block) => "code" in block).map((block) => [block.code, block.title]),
      [
        ["pnpm weft add switch", undefined],
        ['import * as Tokens from "./tokens.ts"', "src/components/ui/switch.component.recipe.ts"],
        [
          'import { SwitchBaseRecipe } from "./switch.component.recipe.ts"',
          "src/components/ui/switch.component.recipe.web.ts"
        ]
      ]
    )
  })

  it("installs the terminal version on the terminal platform", () => {
    // Arrange
    const page = { id: "switch", area: "Components" as const, section: "Components", title: "Switch", lead: "" }
    const target = { component: "SwitchTui", module: "switch-tui", specimen: { checked: true } }
    // Act
    const section = getInstallationSection({ page, platform: "terminal", target })
    // Assert
    assert.deepStrictEqual(
      section.blocks.filter((block) => "code" in block).map((block) => block.code)[0],
      "pnpm weft add switch --platform terminal"
    )
  })

  it("says web only when the platform has no version", () => {
    // Arrange
    const page = { id: "calendar", area: "Components" as const, section: "Components", title: "Calendar", lead: "" }
    // Act
    const section = getInstallationSection({ page, platform: "ios" })
    // Assert
    assert.deepStrictEqual(section.blocks, [{ _tag: "Text", text: "Not available on this platform yet." }])
  })
})

describe("getLoomSection", () => {
  it("shows the loom file as it lands in your app, with the address that opens it", () => {
    // Arrange
    const page = {
      id: "number-field",
      area: "Components" as const,
      section: "Forms",
      title: "Number Field",
      lead: "A number input.",
      loom: 'export const NumberFieldLoom = Loom.make({ title: "Number Field" })',
      loomFile: "packages/components/src/feature/number-field/number-field.loom.ts"
    }
    // Act
    const [section] = getLoomSection({ page })
    // Assert
    assert.strictEqual(section?.heading, "Loom")
    assert.deepInclude(section?.blocks, { _tag: "Code", code: "/__weft/loom?story=Number%20Field", language: "plain" })
    assert.include(
      section?.blocks.map((block) => ("title" in block && block.title) || ""),
      "src/components/ui/number-field.loom.ts"
    )
  })

  it("is empty for a component without a loom file", () => {
    // Arrange
    const page = { id: "x", area: "Components" as const, section: "Forms", title: "X", lead: "" }
    // Act
    const sections = getLoomSection({ page })
    // Assert
    assert.deepStrictEqual(sections, [])
  })
})

describe("getLoomSection imports", () => {
  it("points the loom at the component's copied file", () => {
    // Arrange
    const page = {
      id: "button",
      area: "Components" as const,
      section: "Actions",
      title: "Button",
      lead: "",
      loom: 'import { Button } from "./button.component.ts"\nexport const ButtonLoom = Loom.make({ title: "Button" })',
      loomFile: "packages/components/src/platform/button/button.loom.ts"
    }
    // Act
    const [section] = getLoomSection({ page })
    // Assert
    assert.isTrue(section?.blocks.some((block) => "code" in block && block.code.includes('from "./button.ts"')))
  })
})

describe("getReactSections", () => {
  const page = {
    id: "button",
    area: "Components" as const,
    section: "Actions",
    title: "Button",
    lead: "",
    react: {
      file: "packages/components/src/platform/button/button-react.component.tsx",
      source: "export const ButtonReact = () => null"
    },
    reactLoom: {
      file: "packages/components/src/platform/button/button-react.loom.tsx",
      source: 'import { ButtonReact } from "./button-react.component.tsx"\nexport const ButtonReactLoom = {}'
    }
  }

  it("installs the React version and shows its loom, as they land in your app", () => {
    // Arrange
    const input = { page }
    // Act
    const sections = getReactSections(input)
    // Assert
    const codes = sections.flatMap((section) =>
      section.blocks.flatMap((block) => ("code" in block && [block.code]) || [])
    )
    assert.deepStrictEqual(
      sections.map((section) => section.heading),
      ["Installation", "Loom"]
    )
    assert.include(codes, "/__weft/loom?story=Button&renderer=react")
    assert.include(codes, "pnpm weft add button --renderer react")
    assert.include(codes, "export const Button = () => null")
    assert.isTrue(
      codes.some((code) => code.includes('import { Button } from "./button.tsx"') && code.includes("ButtonLoom"))
    )
  })

  it("says so when the platform has no React version", () => {
    // Arrange
    const input = { page, platform: "terminal" as const }
    // Act
    const [section] = getReactSections(input)
    // Assert
    assert.deepStrictEqual(section?.blocks, [{ _tag: "Text", text: "No React version on this platform yet." }])
  })
})
