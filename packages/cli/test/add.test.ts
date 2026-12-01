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
      yield* runAdd({
        names: ["dialog"],
        dir,
        overwrite: false,
        loom: false,
        platforms: ["web"],
        renderer: "effect-ui"
      })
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

  it.effect("copies the component's loom file, pointed at the copied component", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      yield* runAdd({ names: ["select"], dir, overwrite: false, loom: true, platforms: ["web"], renderer: "effect-ui" })
      // Assert
      const loom = readFileSync(join(dir, "select.loom.ts"), "utf8")
      assert.include(loom, 'from "./select.ts"')
      assert.notMatch(loom, /from "\.\.\//)
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("leaves the loom file out with loom: false", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      yield* runAdd({
        names: ["select"],
        dir,
        overwrite: false,
        loom: false,
        platforms: ["web"],
        renderer: "effect-ui"
      })
      // Assert
      assert.notInclude(readdirSync(dir), "select.loom.ts")
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("keeps files that are already there", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      yield* runAdd({
        names: ["button"],
        dir,
        overwrite: false,
        loom: false,
        platforms: ["web"],
        renderer: "effect-ui"
      })
      // Act
      const written = yield* runAdd({
        names: ["button"],
        dir,
        overwrite: false,
        loom: false,
        platforms: ["web"],
        renderer: "effect-ui"
      })
      // Assert
      assert.deepStrictEqual(written, [])
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("copies a React component and its loom with the React suffix dropped", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      yield* runAdd({ names: ["checkbox"], dir, overwrite: false, loom: true, platforms: ["web"], renderer: "react" })
      // Assert
      const files = readdirSync(dir)
      assert.includeMembers(files, ["checkbox.tsx", "checkbox.loom.tsx", "checkbox.component.recipe.web.ts"])
      assert.match(readFileSync(join(dir, "checkbox.tsx"), "utf8"), /export const Checkbox = /)
      const loom = readFileSync(join(dir, "checkbox.loom.tsx"), "utf8")
      assert.include(loom, 'from "./checkbox.tsx"')
      assert.match(loom, /export const CheckboxLoom = LoomReact\.make/)
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("copies a component's terminal version with its terminal override", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      yield* runAdd({
        names: ["switch"],
        dir,
        overwrite: false,
        loom: false,
        platforms: ["terminal"],
        renderer: "effect-ui"
      })
      // Assert
      const files = readdirSync(dir)
      assert.includeMembers(files, ["switch.ts", "switch.component.recipe.ts", "switch.component.recipe.tui.ts"])
      assert.notInclude(files, "switch-tui.ts")
      assert.match(readFileSync(join(dir, "switch.ts"), "utf8"), /export const Switch = /)
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("copies a component's native version with its native override", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      yield* runAdd({
        names: ["switch"],
        dir,
        overwrite: false,
        loom: false,
        platforms: ["native"],
        renderer: "effect-ui"
      })
      // Assert
      const files = readdirSync(dir)
      assert.includeMembers(files, ["switch.ts", "switch.component.recipe.ts", "switch.component.recipe.native.ts"])
      assert.notMatch(readFileSync(join(dir, "switch.ts"), "utf8"), /from "\.\.\//)
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("renames a terminal component and the components it imports", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      yield* runAdd({
        names: ["dialog"],
        dir,
        overwrite: false,
        loom: false,
        platforms: ["terminal"],
        renderer: "effect-ui"
      })
      // Assert
      const files = readdirSync(dir)
      assert.includeMembers(files, ["dialog.ts", "button.ts"])
      assert.notInclude(files, "dialog-tui.ts")
      const dialog = readFileSync(join(dir, "dialog.ts"), "utf8")
      assert.match(dialog, /export const Dialog = /)
      assert.match(dialog, /import \{[^}]*\bButton\b[^}]*\} from "\.\/button\.ts"/)
      assert.notMatch(dialog, /\bButtonTui\b|\bDialogTui\b/)
      assert.match(readFileSync(join(dir, "button.ts"), "utf8"), /export type ButtonOptions = /)
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("puts each non-web platform in its own folder when adding for several", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      const written = yield* runAdd({
        names: ["button"],
        dir,
        overwrite: false,
        loom: false,
        platforms: ["web", "terminal"],
        renderer: "effect-ui"
      })
      // Assert
      assert.includeMembers(written, ["button.ts", "terminal/button.ts"])
      assert.match(readFileSync(join(dir, "button.ts"), "utf8"), /export const Button = /)
      assert.match(readFileSync(join(dir, "terminal", "button.ts"), "utf8"), /export const Button = /)
    }).pipe(Effect.provide(NodeServices.layer))
  )

  it.effect("fails on a component no platform has", () =>
    Effect.gen(function* () {
      // Arrange
      const dir = mkdtempSync(join(tmpdir(), "weft-add-"))
      // Act
      const error = yield* Effect.flip(
        runAdd({ names: ["nope"], dir, overwrite: false, loom: false, platforms: ["terminal"], renderer: "effect-ui" })
      )
      // Assert
      assert.instanceOf(error, UnknownComponentError)
    }).pipe(Effect.provide(NodeServices.layer))
  )
})
