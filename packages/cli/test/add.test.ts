import { mkdtempSync, readdirSync, readFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { NodeServices } from "@effect/platform-node"
import { assert, describe, it } from "@effect/vitest"
import { Effect } from "effect"
import { runAdd, UnknownComponentError } from "../src/feature/add/add.build.ts"

describe("runAdd", () => {
  it.effect("copies a component with everything it imports", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      yield* runAdd({ names: ["dialog"], dir, overwrite: false, platforms: ["web"] })
      // Assert
      const files = readdirSync(dir)
      assert.includeMembers(files, [
        "dialog.ts",
        "button.ts",
        "tokens.ts",
        "scales.ts",
        "dialog.component.recipe.ts",
        "dialog.component.recipe.web.ts"
      ])
      assert.notMatch(readFileSync(join(dir, "dialog.ts"), "utf8"), /from "\.\.\//)
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("keeps files that are already there", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      yield* runAdd({ names: ["button"], dir, overwrite: false, platforms: ["web"] })
      // Act
      const written = yield* runAdd({ names: ["button"], dir, overwrite: false, platforms: ["web"] })
      // Assert
      assert.deepStrictEqual(written, [])
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("copies a component's terminal version with its terminal override", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      yield* runAdd({ names: ["switch"], dir, overwrite: false, platforms: ["terminal"] })
      // Assert
      const files = readdirSync(dir)
      assert.includeMembers(files, ["switch-tui.ts", "switch.component.recipe.ts", "switch.component.recipe.tui.ts"])
      assert.notInclude(files, "switch.ts")
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("copies a component's native version with its native override", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      yield* runAdd({ names: ["switch"], dir, overwrite: false, platforms: ["native"] })
      // Assert
      const files = readdirSync(dir)
      assert.includeMembers(files, [
        "switch-native.ts",
        "switch.component.recipe.ts",
        "switch.component.recipe.native.ts"
      ])
      assert.notMatch(readFileSync(join(dir, "switch-native.ts"), "utf8"), /from "\.\.\//)
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("fails on a component no platform has", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      const error = yield* Effect.flip(runAdd({ names: ["nope"], dir, overwrite: false, platforms: ["terminal"] }))
      // Assert
      assert.instanceOf(error, UnknownComponentError)
    }).pipe(Effect.provide(NodeServices.layer))
  )
})
