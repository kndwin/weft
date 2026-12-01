import { Array, Console, Data, Effect, FileSystem, Option, Path } from "effect"
import { loadComponentsRoot, loadExports, runWriteRecipes } from "../../platform/recipe/recipe.build.ts"
import {
  getComponentNames,
  getComponentPath,
  getImportLine,
  getLoomPath,
  getPlatformDir,
  getPlatformPackages
} from "./add.pure.ts"
import type { AddOptions } from "./add.schema.ts"

export class UnknownComponentError extends Data.TaggedError("UnknownComponentError")<{
  readonly names: ReadonlyArray<string>
  readonly available: ReadonlyArray<string>
}> {
  override get message() {
    return `weft: no component named ${this.names.join(", ")}. Available: ${this.available.join(", ")}`
  }
}

export const runAdd = Effect.fn("cli/add/runAdd")(function* (options: AddOptions) {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  const root = yield* loadComponentsRoot()
  const exports = yield* loadExports(root)
  if (options.names.length === 0) {
    for (const platform of options.platforms) {
      yield* Console.log(
        `Components (${options.renderer}, ${platform}): ${getComponentNames({ exports, platform, renderer: options.renderer }).join(", ")}`
      )
    }
    return []
  }
  const found = Array.flatMap(options.platforms, (platform) =>
    Array.map(options.names, (name) => ({
      name,
      platform,
      path: getComponentPath({ exports, name, platform, renderer: options.renderer })
    }))
  )
  const unknown = Array.filter(options.names, (name) =>
    Array.every(found, (entry) => entry.name !== name || Option.isNone(entry.path))
  )
  if (unknown.length > 0) {
    return yield* new UnknownComponentError({
      names: unknown,
      available: Array.dedupe(
        Array.flatMap(options.platforms, (platform) =>
          getComponentNames({ exports, platform, renderer: options.renderer })
        )
      )
    })
  }
  const written: Array<string> = []
  for (const platform of options.platforms) {
    const entries = Array.filter(found, (entry) => entry.platform === platform)
    for (const entry of entries) {
      if (Option.isNone(entry.path)) {
        yield* Console.log(`  skipped ${entry.name}: no ${platform} version`)
      }
    }
    const paths = Array.getSomes(Array.map(entries, (entry) => entry.path))
    if (paths.length === 0) {
      continue
    }
    const dir = getPlatformDir({ dir: options.dir, platform, platforms: options.platforms })
    const looms: Array<string> = []
    if (options.loom && platform === "web") {
      for (const file of paths) {
        const loom = getLoomPath({ path: file })
        if (loom !== file && (yield* fs.exists(path.join(root, loom)))) {
          looms.push(loom)
        }
      }
    }
    const targets = yield* runWriteRecipes(root, [...paths, ...looms], { dir, overwrite: options.overwrite })
    written.push(...Array.map(targets, (target) => path.relative(options.dir, path.join(dir, target))))
    for (const file of paths) {
      const source = yield* fs.readFileString(path.join(root, file))
      yield* Console.log(getImportLine({ dir, path: file, source }))
    }
    const packages = getPlatformPackages({ platform, renderer: options.renderer })
    if (packages.length > 0) {
      yield* Console.log(`  needs   ${packages.join(" ")}`)
    }
  }
  return written
})
