import { fileURLToPath } from "node:url"
import { Console, Data, Effect, FileSystem, Match, Path, Record, Schema } from "effect"
import { getRecipeCollisions } from "./recipe.pure.ts"
import {
  mapPathToRecipeFile,
  mapPathToSourcePath,
  mapSourcesToRenames,
  mapSourceToImports,
  mapSourceToRecipeSource
} from "./recipe.pure.map.ts"
import { ComponentPackageSchema, type WriteRecipeOptions } from "./recipe.schema.ts"

export class RecipeCollisionError extends Data.TaggedError("RecipeCollisionError")<{
  readonly files: ReadonlyArray<string>
}> {
  override get message() {
    return `weft: more than one component would be written to ${this.files.join(", ")}`
  }
}

export const loadPackageRoot = Effect.fn("cli/recipe/loadPackageRoot")(function* (file: string) {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  let dir = path.dirname(file)
  while (!(yield* fs.exists(path.join(dir, "package.json"))) && path.dirname(dir) !== dir) {
    dir = path.dirname(dir)
  }
  return dir
})

export const loadComponentsRoot = Effect.fn("cli/recipe/loadComponentsRoot")(function* () {
  return yield* loadPackageRoot(fileURLToPath(import.meta.resolve("@weft/components/tokens")))
})

export const loadSourceFile = Effect.fn("cli/recipe/loadSourceFile")(function* (specifier: string) {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  const file = fileURLToPath(import.meta.resolve(specifier))
  const root = yield* loadPackageRoot(file)
  return yield* fs.readFileString(path.join(root, mapPathToSourcePath({ path: path.relative(root, file) })))
})

export const loadExports = Effect.fn("cli/recipe/loadExports")(function* (root: string) {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  const text = yield* fs.readFileString(path.join(root, "package.json"))
  const { exports } = yield* Schema.decodeUnknownEffect(Schema.fromJsonString(ComponentPackageSchema))(text)
  const sources = Record.map(exports, (file) => mapPathToSourcePath({ path: file.replace(/^\.\//, "") }))
  return yield* Effect.forEach(Object.entries(sources), ([key, source]) =>
    Effect.map(fs.exists(path.join(root, source)), (found) =>
      Match.value(found || !source.endsWith(".ts")).pipe(
        Match.when(true, () => [key, `./${source}`] as const),
        Match.orElse(() => [key, `./${source}x`] as const)
      )
    )
  ).pipe(Effect.map((entries) => Object.fromEntries(entries)))
})

export const scanRecipeFiles = Effect.fn("cli/recipe/scanRecipeFiles")(function* (
  root: string,
  entries: ReadonlyArray<string>
) {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  const sources = new Map<string, string>()
  const queue = [...entries]
  while (queue.length > 0) {
    const file = queue.shift() ?? ""
    if (sources.has(file)) {
      continue
    }
    const source = yield* fs.readFileString(path.join(root, file))
    sources.set(file, source)
    queue.push(...mapSourceToImports({ path: file, source }))
  }
  return sources
})

export const runWriteFile = Effect.fn("cli/recipe/runWriteFile")(function* (
  target: string,
  content: string,
  overwrite: boolean
) {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  yield* fs.makeDirectory(path.dirname(target), { recursive: true })
  if ((yield* fs.exists(target)) && !overwrite) {
    yield* Console.log(`  kept    ${target}`)
    return false
  }
  yield* fs.writeFileString(target, content)
  yield* Console.log(`  added   ${target}`)
  return true
})

export const runWriteRecipes = Effect.fn("cli/recipe/runWriteRecipes")(function* (
  root: string,
  entries: ReadonlyArray<string>,
  options: WriteRecipeOptions
) {
  const path = yield* Path.Path
  const sources = yield* scanRecipeFiles(root, entries)
  const collisions = getRecipeCollisions({ paths: [...sources.keys()] })
  if (collisions.length > 0) {
    return yield* new RecipeCollisionError({ files: collisions })
  }
  const renames = mapSourcesToRenames({ sources: Object.fromEntries(sources) })
  const written: Array<string> = []
  for (const [file, source] of sources) {
    const target = mapPathToRecipeFile({ path: file })
    const wrote = yield* runWriteFile(
      path.join(options.dir, target),
      mapSourceToRecipeSource({ path: file, source, renames }),
      options.overwrite
    )
    if (wrote) {
      written.push(target)
    }
  }
  return written
})
