import { Array, Context, Data, Effect, Match, Predicate, Record } from "effect"
import { mapExportsToModuleSource } from "../../feature/codegen/codegen.pure.map.ts"
import type { CompiledExport } from "../../feature/codegen/codegen.schema.ts"
import { mapGlobalRuleToCssRules } from "../css/css.pure.map.ts"
import { mapRecipeToCompiledRecipe } from "../../feature/recipe/recipe.pure.map.ts"
import { mapCauseToMessage } from "../message/message.pure.map.ts"
import { type Adapter, isAdapter } from "../rules/rules.pure.predicate.ts"
import type { Output } from "../rules/rules.schema.ts"
import type { CompiledFile, CompileOptions, Origin } from "./engine.schema.ts"

export class EvaluationError extends Data.TaggedError("EvaluationError")<{
  readonly file: string
  readonly cause: unknown
}> {
  override get message() {
    return `engine-html-css: couldn't evaluate ${this.file}: ${mapCauseToMessage({ cause: this.cause })}`
  }
}

export class AdapterError extends Data.TaggedError("AdapterError")<{
  readonly adapter: string
  readonly exportName: string
  readonly cause: unknown
}> {
  override get message() {
    const reason = mapCauseToMessage({ cause: this.cause })
    return `engine-html-css: adapter ${this.adapter} failed on ${this.exportName}: ${reason}`
  }
}

export class ModuleLoader extends Context.Service<
  ModuleLoader,
  {
    readonly load: (id: string, importer?: string) => Effect.Effect<Readonly<Record<string, unknown>>, EvaluationError>
    readonly originOf: (value: unknown) => Effect.Effect<Origin | undefined>
  }
>()("@weft/engine-html-css/ModuleLoader") {}

const adapterOf = Effect.fn("engine-html-css/adapterOf")(function* (options: CompileOptions, file: string) {
  const loader = yield* ModuleLoader
  const mod = yield* loader.load(options.adapter, file)
  if (isAdapter({ value: mod.composeOutput })) {
    return mod.composeOutput as Adapter
  }
  return yield* new AdapterError({
    adapter: options.adapter,
    exportName: "composeOutput",
    cause: "it has no `composeOutput` export"
  })
})

const getLowered = (
  name: string,
  value: unknown,
  out: Output | undefined,
  options: CompileOptions,
  theme: string | undefined
) => {
  if (out === undefined) {
    return { css: [], exported: { name, value } satisfies CompiledExport }
  }
  const globals = (out.globals ?? []).flatMap((rule) => mapGlobalRuleToCssRules({ rule }))
  if (out.recipes === undefined) {
    return { css: globals, exported: { name, value: out.runtime } satisfies CompiledExport }
  }
  const compiled = Record.map(out.recipes, (recipe) =>
    mapRecipeToCompiledRecipe({
      recipe,
      scope: options.scope,
      debug: options.debug,
      ...Match.value(theme).pipe(
        Match.when(undefined, () => ({})),
        Match.orElse((name) => ({ theme: name }))
      )
    })
  )
  return {
    css: [...globals, ...Array.flatten(Record.collect(compiled, (_, c) => c.css))],
    exported: {
      name,
      runtime: out.runtime,
      recipesAt: out.recipesAt,
      recipes: Record.map(compiled, (c) => c.runtime)
    } satisfies CompiledExport
  }
}

const themeOf = (value: unknown): { readonly theme: string; readonly replaces: unknown } | undefined => {
  if (!Predicate.isObject(value)) {
    return undefined
  }
  const { theme, replaces, target } = value as {
    readonly theme?: unknown
    readonly replaces?: unknown
    readonly target?: unknown
  }
  if (!Predicate.isString(theme) || replaces === undefined || target !== "web") {
    return undefined
  }
  return { theme, replaces }
}

const recipesOf = (value: unknown): ReadonlyArray<unknown> => {
  if (!Predicate.isObject(value)) {
    return []
  }
  const { recipes } = value as { readonly recipes?: unknown }
  if (!globalThis.Array.isArray(recipes)) {
    return []
  }
  return recipes
}

const compileThemed = Effect.fn("engine-html-css/compileThemed")(function* (
  compile: Adapter,
  options: CompileOptions,
  name: string,
  value: unknown,
  themed: { readonly theme: string; readonly replaces: unknown }
) {
  const loader = yield* ModuleLoader
  const origin = yield* loader.originOf(themed.replaces)
  if (origin === undefined) {
    return yield* new AdapterError({
      adapter: options.adapter,
      exportName: name,
      cause: "it replaces a recipe that no loaded module exports"
    })
  }
  const out = yield* Effect.try({
    try: () => compile({ value, exportName: origin.exportName }),
    catch: (cause) => new AdapterError({ adapter: options.adapter, exportName: name, cause })
  })
  return getLowered(name, value, out, { ...options, scope: origin.scope }, themed.theme)
})

const compileExport = Effect.fn("engine-html-css/compileExport")(function* (
  compile: Adapter,
  options: CompileOptions,
  name: string,
  value: unknown
) {
  const themed = themeOf(value)
  if (themed !== undefined) {
    return yield* compileThemed(compile, options, name, value, themed)
  }
  const out = yield* Effect.try({
    try: () => compile({ value, exportName: name }),
    catch: (cause) => new AdapterError({ adapter: options.adapter, exportName: name, cause })
  })
  const lowered = getLowered(name, value, out, options, undefined)
  const carried = yield* Effect.forEach(recipesOf(value), (recipe) =>
    Match.value(themeOf(recipe)).pipe(
      Match.when(undefined, () => Effect.succeed([])),
      Match.orElse((inner) => Effect.map(compileThemed(compile, options, name, recipe, inner), (l) => l.css))
    )
  )
  return { ...lowered, css: [...lowered.css, ...Array.flatten(carried)] }
})

export const compileFile = Effect.fn("engine-html-css/compileFile")(function* (file: string, options: CompileOptions) {
  const loader = yield* ModuleLoader
  const mod = yield* loader.load(file)
  const compile = yield* adapterOf(options, file)
  const lowered = yield* Effect.forEach(Record.toEntries(mod), ([name, value]) =>
    compileExport(compile, options, name, value)
  )
  return {
    css: Array.flatMap(lowered, (l) => l.css).join("\n"),
    code: mapExportsToModuleSource({
      exports: Array.map(lowered, (l) => l.exported),
      imports: { css: options.cssImport, runtime: options.runtimeImport }
    })
  } satisfies CompiledFile
})
