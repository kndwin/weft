import { Array, Match } from "effect"
import type {
  MapPathToRecipeFileInput,
  MapSourcesToRenamesInput,
  MapSourceToImportsInput,
  MapSourceToRecipeSourceInput,
  Renames
} from "./recipe.schema.ts"

const relativeImport = /(from\s+)"(\.{1,2}\/[^"]+)"/g

const variantFile = /-(?:react-tui|react-native|react|tui|native)\.(?:component|loom)\.tsx?$/

const variantComponent = /-(?:react-tui|react-native|react|tui|native)\.component\.(tsx?)$/

const variantLoom = /-react\.loom\.tsx$/

const variantExport =
  /export\s+(?:const|type|interface|function|class)\s+(([A-Z]\w*?)(?:ReactTui|ReactNative|React|Tui|Native)(Options|Props|Loom)?)\b/g

const mapSegmentsToPath = ({ segments }: { readonly segments: ReadonlyArray<string> }) =>
  Array.reduce(segments, [] as ReadonlyArray<string>, (resolved, segment) =>
    Match.value(segment).pipe(
      Match.when(".", () => resolved),
      Match.when("..", () => resolved.slice(0, -1)),
      Match.orElse((name) => [...resolved, name])
    )
  ).join("/")

const mapImportToPath = ({ path, specifier }: { readonly path: string; readonly specifier: string }) =>
  mapSegmentsToPath({ segments: [...path.split("/").slice(0, -1), ...specifier.split("/")] })

export const mapPathToRecipeFile = ({ path }: MapPathToRecipeFileInput): string => {
  const file = path.split("/").at(-1) ?? path
  return Match.value(file).pipe(
    Match.when("contract.token.ts", () => "tokens.ts"),
    Match.when("scales.schema.ts", () => "scales.ts"),
    Match.when(
      (name: string) => variantComponent.test(name),
      (name) => name.replace(variantComponent, ".$1")
    ),
    Match.when(
      (name: string) => variantLoom.test(name),
      (name) => name.replace(variantLoom, ".loom.tsx")
    ),
    Match.when(
      (name: string) => /\.component\.tsx?$/.test(name),
      (name) => name.replace(/\.component\.(tsx?)$/, ".$1")
    ),
    Match.orElse((name) => name)
  )
}

export const mapSourceToImports = ({ path, source }: MapSourceToImportsInput): ReadonlyArray<string> =>
  Array.map([...source.matchAll(relativeImport)], (match) => mapImportToPath({ path, specifier: match[2] ?? "" }))

const identifier = /\b[A-Z]\w*\b/g

const mapSourceToRenamedSource = ({ source, renames }: { readonly source: string; readonly renames: Renames }) =>
  source.replaceAll(identifier, (name) => renames[name] ?? name)

export const mapSourcesToRenames = ({ sources }: MapSourcesToRenamesInput): Renames =>
  Object.fromEntries(
    Array.flatMap(
      Array.filter(Object.entries(sources), ([path]) => variantFile.test(path)),
      ([, source]) =>
        Array.map(
          [...source.matchAll(variantExport)],
          (match) => [match[1] ?? "", `${match[2] ?? ""}${match[3] ?? ""}`] as const
        )
    )
  )

export const mapSourceToRecipeSource = ({ path, source, renames }: MapSourceToRecipeSourceInput): string =>
  mapSourceToRenamedSource({
    source: source.replaceAll(
      relativeImport,
      (_match, keyword: string, specifier: string) =>
        `${keyword}"./${mapPathToRecipeFile({ path: mapImportToPath({ path, specifier }) })}"`
    ),
    renames
  })

export const mapPathToSourcePath = ({ path }: MapPathToRecipeFileInput): string =>
  path.replace(/^dist\/(.*)\.js$/, "src/$1.ts")
