import { assert, describe, it } from "@effect/vitest"
import * as Kit from "@weft/design-system/Kit"
import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import { Effect } from "effect"
import { mapSlotRuleToSelectors } from "../src/feature/adapter/selector.pure.map.ts"
import * as UnknownState from "../src/feature/adapter/unknown-state.make.ts"
import { getRecipeClasses } from "../src/feature/classes/classes.pure.ts"
import * as Uncompiled from "../src/feature/classes/uncompiled.make.ts"

const failure = <E>(f: () => unknown) => Effect.try({ try: f, catch: (e) => e as E }).pipe(Effect.flip)

describe("typed errors", () => {
  it.effect("getRecipeClasses fails with UncompiledRecipeError outside the engine", () =>
    Effect.gen(function* () {
      // Arrange
      const CardBaseRecipe = Recipe.make(Kit.makeSingle("Card"))({ base: { root: { display: Style.Display.Flex } } })
      // Act
      const error = yield* failure<Uncompiled.UncompiledRecipeError>(() =>
        getRecipeClasses({ recipe: CardBaseRecipe, props: {} })
      )
      // Assert
      assert.instanceOf(error, Uncompiled.UncompiledRecipeError)
      assert.strictEqual(error.kit, "Card")
    })
  )
  it.effect("mapSlotRuleToSelectors fails with UnknownStateError on a state the part doesn't have", () =>
    Effect.gen(function* () {
      // Arrange
      const rule = { states: { open: { opacity: 1 } } }
      // Act
      const error = yield* failure<UnknownState.UnknownStateError>(() =>
        mapSlotRuleToSelectors({ rule, partStates: {} })
      )
      // Assert
      assert.instanceOf(error, UnknownState.UnknownStateError)
      assert.strictEqual(error.state, "open")
    })
  )
})
