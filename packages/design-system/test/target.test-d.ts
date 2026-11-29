import { Schema } from "effect"
import * as Recipe from "../src/feature/recipe/recipe.make.ts"
import * as Style from "../src/platform/style/style.make.ts"
import * as Kit from "../src/platform/kit/kit.make.ts"
import * as EngineTarget from "../src/platform/target/engine-target.make.ts"

const Parts = Kit.makeSingle("Chip", { disabled: "[data-disabled]" })
const Terminal = EngineTarget.make("terminal", {
  extensions: Schema.Struct({ inverse: Schema.optionalKey(Schema.Boolean) }),
  states: ["disabled"]
})
const ChipBaseRecipe = Recipe.make(Parts)({ base: { root: { display: Style.Display.Flex } } })
const makeTerminal = Recipe.makeOverride(ChipBaseRecipe, Terminal)

export const withExtension = makeTerminal({
  base: { root: { inverse: true, states: { disabled: { inverse: false } } } }
})

export const withCursor = makeTerminal({
  base: {
    root: {
      // @ts-expect-error a terminal override has no cursor
      cursor: "pointer"
    }
  }
})

export const withHover = makeTerminal({
  base: {
    root: {
      states: {
        // @ts-expect-error the terminal target has no hover state
        hover: { inverse: true }
      }
    }
  }
})
