import { Array, Match } from "effect"
import type {
  MapPathToRecipeFileInput,
  MapSourcesToRenamesInput,
  MapSourceToImportsInput,
  MapSourceToRecipeSourceInput,
  Renames
} from "./recipe.schema.ts"

const relativeImport = /(from\s+)"(\.{1,2}\/[^"]+)"/g

const variantComponent = /-(?:tui|native)\.component\.ts$/

const variantExport = /export\s+(?:const|type|interface|function|class)\s+(([A-Z]\w*?)(?:Tui|Native)(Options)?)\b/g

const mapSegmentsToPath = (segments: ReadonlyArray<string>) =>
  Array.reduce(segments, [] as ReadonlyArray<string>, (resolved, segment) =>
    Match.value(segment).pipe(
      Match.when(".", () => resolved),
      Match.when("..", () => resolved.slice(0, -1)),
      Match.orElse((name) => [...resolved, name])
    )
  ).join("/")

const mapImportToPath = (path: string, specifier: string) =>
  mapSegmentsToPath([...path.split("/").slice(0, -1), ...specifier.split("/")])

export const mapPathToRecipeFile = ({ path }: MapPathToRecipeFileInput): string => {
  const file = path.split("/").at(-1) ?? path
  return Match.value(file).pipe(
    Match.when("contract.token.ts", () => "tokens.ts"),
    Match.when("scales.schema.ts", () => "scales.ts"),
    Match.when(
      (name: string) => variantComponent.test(name),
      (name) => name.replace(variantComponent, ".ts")
    ),
    Match.when(
      (name: string) => name.endsWith(".component.ts"),
      (name) => name.replace(/\.component\.ts$/, ".ts")
    ),
    Match.orElse((name) => name)
  )
}

export const mapSourceToImports = ({ path, source }: MapSourceToImportsInput): ReadonlyArray<string> =>
  Array.map([...source.matchAll(relativeImport)], (match) => mapImportToPath(path, match[2] ?? ""))

const identifier = /\b[A-Z]\w*\b/g

const mapSourceToRenamedSource = (source: string, renames: Renames) =>
  source.replaceAll(identifier, (name) => renames[name] ?? name)

export const mapSourcesToRenames = ({ sources }: MapSourcesToRenamesInput): Renames =>
  Object.fromEntries(
    Array.flatMap(
      Array.filter(Object.entries(sources), ([path]) => variantComponent.test(path)),
      ([, source]) =>
        Array.map(
          [...source.matchAll(variantExport)],
          (match) => [match[1] ?? "", `${match[2] ?? ""}${match[3] ?? ""}`] as const
        )
    )
  )

export const mapSourceToRecipeSource = ({ path, source, renames }: MapSourceToRecipeSourceInput): string =>
  mapSourceToRenamedSource(
    source.replaceAll(
      relativeImport,
      (_match, keyword: string, specifier: string) =>
        `${keyword}"./${mapPathToRecipeFile({ path: mapImportToPath(path, specifier) })}"`
    ),
    renames
  )

export const mapPathToSourcePath = ({ path }: MapPathToRecipeFileInput): string =>
  path.replace(/^dist\/(.*)\.js$/, "src/$1.ts")
