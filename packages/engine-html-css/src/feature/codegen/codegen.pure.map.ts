import { Match, Record } from "effect"
import type { CompiledExport, MapExportsToModuleSourceInput } from "./codegen.schema.ts"

const getJson = ({ value }: { readonly value: unknown }): string => JSON.stringify(value) ?? "undefined"

const getExportExpression = ({ e }: { readonly e: CompiledExport }): string => {
  if ("value" in e) {
    return getJson({ value: e.value })
  }
  const classes = `{${Record.collect(e.recipes, (key, r) => `${getJson({ value: key })}: __recipe({ runtime: ${getJson({ value: r })} })`).join(", ")}}`
  return Match.value(e.recipesAt === undefined).pipe(
    Match.when(true, () => `{ ...${getJson({ value: e.runtime })}, ...${classes} }`),
    Match.orElse(() => `{ ...${getJson({ value: e.runtime })}, ${getJson({ value: e.recipesAt })}: ${classes} }`)
  )
}

export const mapExportsToModuleSource = ({ exports, imports }: MapExportsToModuleSourceInput): string =>
  [
    `import ${getJson({ value: imports.css })}`,
    `import { composeRecipe as __recipe } from ${getJson({ value: imports.runtime })}`,
    ...exports.map((e) => `export const ${e.name} = ${getExportExpression({ e })}`)
  ].join("\n")
