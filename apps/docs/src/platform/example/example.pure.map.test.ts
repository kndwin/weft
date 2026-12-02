import { assert, describe, it } from "@effect/vitest"
import { mapReactSourceToCode, mapSourceToExampleMeta, mapSourceToRecipe } from "./example.pure.map.ts"

describe("mapSourceToExampleMeta", () => {
  it("reads the title and order an example exports", () => {
    // Arrange
    const source = 'export const title = "Pick a day"\nexport const order = 2\n'
    // Act
    const meta = mapSourceToExampleMeta({ source, file: "booking" })
    // Assert
    assert.deepStrictEqual(meta, { title: "Pick a day", order: 2 })
  })

  it("falls back to the file name and last place", () => {
    // Arrange
    const source = "export default 1\n"
    // Act
    const meta = mapSourceToExampleMeta({ source, file: "date-range" })
    // Assert
    assert.deepStrictEqual(meta, { title: "Date range", order: 99 })
  })
})

describe("mapSourceToRecipe", () => {
  it("imports components from the app's own copies", () => {
    // Arrange
    const source = [
      'import { Button } from "@weft/components/button"',
      'import { VStack } from "@weft/components/layout/stack"',
      'import * as Theme from "@weft/design-system/theme"'
    ].join("\n")
    // Act
    const recipe = mapSourceToRecipe({ source })
    // Assert
    assert.strictEqual(
      recipe,
      [
        'import { Button } from "@/components/ui/button"',
        'import { VStack } from "@/components/ui/stack"',
        'import * as Theme from "@weft/design-system/theme"'
      ].join("\n")
    )
  })

  it("points a recipe at the copied contract and scales", () => {
    // Arrange
    const source = [
      'import * as Tokens from "../../platform/token/contract.token.ts"',
      'import { ToneSchema } from "../scale/scales.schema.ts"'
    ].join("\n")
    // Act
    const recipe = mapSourceToRecipe({ source })
    // Assert
    assert.strictEqual(
      recipe,
      ['import * as Tokens from "./tokens.ts"', 'import { ToneSchema } from "./scales.ts"'].join("\n")
    )
  })
})

describe("mapReactSourceToCode", () => {
  it("imports the app's own React copies by their plain names and drops the docs metadata", () => {
    // Arrange
    const source = [
      'import { ButtonReact } from "@weft/components/button-react"',
      'import { HStackReact } from "@weft/components/stack-react"',
      "",
      'export const title = "Card"',
      "export const order = 1",
      "",
      'export const Card = () => <HStackReact><ButtonReact tone="primary">Save</ButtonReact></HStackReact>',
      ""
    ].join("\n")
    // Act
    const code = mapReactSourceToCode({ source })
    // Assert
    assert.strictEqual(
      code,
      [
        'import { Button } from "@/components/ui/button"',
        'import { HStack } from "@/components/ui/stack"',
        "",
        'export const Card = () => <HStack><Button tone="primary">Save</Button></HStack>'
      ].join("\n")
    )
  })

  it("maps terminal and native React copies the same way", () => {
    // Arrange
    const source = [
      'import { ButtonReactTui } from "@weft/components/button-react-tui"',
      'import { TextReactNative } from "@weft/components/text-react-native"',
      'import { View } from "react-native"',
      "",
      'export const Login = () => <View><ButtonReactTui label="Go" /><TextReactNative>Hi</TextReactNative></View>',
      ""
    ].join("\n")
    // Act
    const code = mapReactSourceToCode({ source })
    // Assert
    assert.strictEqual(
      code,
      [
        'import { Button } from "@/components/ui/button"',
        'import { Text } from "@/components/ui/text"',
        'import { View } from "react-native"',
        "",
        'export const Login = () => <View><Button label="Go" /><Text>Hi</Text></View>'
      ].join("\n")
    )
  })
})
