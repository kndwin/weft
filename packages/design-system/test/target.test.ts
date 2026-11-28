import { assert, describe, it } from "@effect/vitest"
import { Layer, Schema } from "effect"
import * as Recipe from "../src/feature/style/style.make.ts"
import * as Style from "../src/feature/style/style-value.make.ts"
import * as Theme from "../src/feature/theme/theme.make.ts"
import { composeOutput } from "../src/platform/compile/compile.pure.ts"
import * as Kit from "../src/platform/kit/kit.make.ts"
import * as EngineTarget from "../src/platform/target/engine-target.make.ts"
import * as TokenColor from "../src/platform/token/token-color.make.ts"
import * as TokenLength from "../src/platform/token/token-length.make.ts"
import * as Variant from "../src/platform/variant/variant.make.ts"

const Colors = TokenColor.make("color", ["fg", "accent"])
const Spacing = TokenLength.make("spacing", [1, 2, 3])
const Parts = Kit.makeSingle("Chip", { disabled: "[data-disabled]" })
const Terminal = EngineTarget.make("terminal", {
  extensions: Schema.Struct({ inverse: Schema.optionalKey(Schema.Boolean) }),
  states: ["disabled"]
})
const Web = EngineTarget.make("web", { extensions: Schema.Struct({ cursor: Schema.optionalKey(Schema.String) }) })
const ChipStyle = Recipe.make(Parts)({
  base: {
    root: { display: Style.Display.Flex, gap: Spacing(2), states: { disabled: { opacity: Style.Opacity(0.5) } } }
  },
  variants: {
    tone: Variant.make(Schema.Literals(["plain", "accent"]), { plain: {}, accent: { root: { color: Colors.accent } } })
  }
})

describe("token groups", () => {
  it("are callable, and a call gives the same ref as indexing", () => {
    // Arrange
    const key = 3
    // Act
    const ref = Spacing(key)
    // Assert
    assert.strictEqual(ref, Spacing[3])
  })
})

describe("Style values", () => {
  it("reject an opacity outside 0 to 1", () => {
    // Arrange
    const value = 1.5
    // Act
    const make = () => Style.Opacity(value)
    // Assert
    assert.throws(make)
  })
})

describe("Recipe.makeOverride", () => {
  it("merges a target's styles into the recipe, keeping the recipe's own", () => {
    // Arrange
    const spec = { base: { root: { inverse: true, states: { disabled: { inverse: false } } } } }
    // Act
    const chip = Recipe.makeOverride(ChipStyle, Terminal)(spec) as unknown as Recipe.Definition
    // Assert
    assert.deepStrictEqual(chip.base.root as unknown, {
      display: Style.Display.Flex,
      gap: Spacing[2],
      inverse: true,
      states: { disabled: { opacity: Style.Opacity(0.5), inverse: false } }
    })
  })

  it("merges variant styles per value", () => {
    // Arrange
    const spec = { variants: { tone: { accent: { root: { inverse: true } } } } }
    // Act
    const chip = Recipe.makeOverride(ChipStyle, Terminal)(spec) as unknown as Recipe.Definition
    // Assert
    assert.deepStrictEqual(chip.variants.tone?.styles.accent, { root: { color: Colors.accent, inverse: true } })
  })

  it("leaves a terminal override out of the web compile", () => {
    // Arrange
    const chip = Recipe.makeOverride(ChipStyle, Terminal)({ base: { root: { inverse: true } } })
    // Act
    const output = composeOutput({ value: chip, exportName: "ChipTerminalStyle" })
    // Assert
    assert.isUndefined(output)
  })

  it("compiles a web override under the kit's name, with typed values printed as CSS", () => {
    // Arrange
    const chip = Recipe.makeOverride(ChipStyle, Web)({ base: { root: { cursor: "pointer" } } })
    // Act
    const output = composeOutput({ value: chip, exportName: "ChipWebStyle" })
    // Assert
    assert.deepStrictEqual(output?.recipes?.root?.debugId, "Chip_root")
    assert.deepInclude(output?.recipes?.root?.base, { display: "flex", gap: "var(--spacing-2)", cursor: "pointer" })
  })
})

describe("Theme.make with extends", () => {
  it("overrides only the groups it gives, and keeps the parent's modes", () => {
    // Arrange
    const parent = Theme.make(
      { Colors, Spacing },
      {
        name: "web",
        layer: Layer.mergeAll(
          Layer.succeed(Colors, { fg: "#000000", accent: "#0000ff" }),
          Layer.succeed(Spacing, { 1: 4, 2: 8, 3: 12 })
        ),
        modes: { dark: Layer.succeed(Colors, { fg: "#ffffff", accent: "#0000ff" }) }
      }
    )
    // Act
    const theme = Theme.make(
      { Colors, Spacing },
      { name: "terminal", extends: parent, layer: Layer.succeed(Spacing, { 1: 0, 2: 1, 3: 1 }) }
    )
    // Assert
    assert.deepStrictEqual(theme.vars.base, {
      "--color-fg": "#000000",
      "--color-accent": "#0000ff",
      "--spacing-1": "0px",
      "--spacing-2": "1px",
      "--spacing-3": "1px"
    })
    assert.deepStrictEqual(theme.vars.modes, { dark: { "--color-fg": "#ffffff" } })
  })
})
