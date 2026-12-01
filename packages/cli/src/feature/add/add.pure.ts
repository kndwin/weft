import { Array, Match, Option, Order } from "effect"
import { mapPathToRecipeFile, mapSourcesToRenames } from "../../platform/recipe/recipe.pure.map.ts"
import { platformPackages, platformSuffixes } from "./add.constant.ts"
import type {
  GetComponentNamesInput,
  GetComponentPathInput,
  GetImportLineInput,
  GetPlatformDirInput,
  GetPlatformPackagesInput,
  GetLoomPathInput
} from "./add.schema.ts"

const variantSuffixes = [platformSuffixes.terminal, platformSuffixes.native]

const exportedComponent = /export const ([A-Z]\w*)/g

const isComponent = ([, path]: readonly [string, string]) => path.endsWith(".component.ts")

const isVariant = (name: string) => Array.some(variantSuffixes, (suffix) => name.endsWith(suffix))

const mapKeyToName = (key: string) => key.split("/").at(-1) ?? key

const getNames = (exports: GetComponentNamesInput["exports"]) =>
  Array.map(Array.filter(Object.entries(exports), isComponent), ([key]) => mapKeyToName(key))

export const getComponentNames = ({ exports, platform }: GetComponentNamesInput): ReadonlyArray<string> => {
  const suffix = platformSuffixes[platform]
  const names = Match.value(platform).pipe(
    Match.when("web", () => Array.filter(getNames(exports), (name) => !isVariant(name))),
    Match.orElse(() =>
      Array.map(
        Array.filter(getNames(exports), (name) => name.endsWith(suffix)),
        (name) => name.slice(0, -suffix.length)
      )
    )
  )
  return Array.sort(names, Order.String)
}

export const getComponentPath = ({ exports, name, platform }: GetComponentPathInput): Option.Option<string> => {
  const suffix = platformSuffixes[platform]
  return Option.map(
    Array.findFirst(
      Array.filter(Object.entries(exports), isComponent),
      ([key]) => key === `./${name}${suffix}` || mapKeyToName(key) === `${mapKeyToName(name)}${suffix}`
    ),
    ([, path]) => path.replace(/^\.\//, "")
  )
}

export const getImportLine = ({ dir, path, source }: GetImportLineInput): string => {
  const renames = mapSourcesToRenames({ sources: { [path]: source } })
  const names = Array.map(
    Array.filter(
      Array.map([...source.matchAll(exportedComponent)], (match) => match[1] ?? ""),
      (name) => !name.endsWith("Recipe") && !name.endsWith("Def")
    ),
    (name) => renames[name] ?? name
  )
  const module = mapPathToRecipeFile({ path }).replace(/\.ts$/, "")
  const folder = dir.replace(/\/+$/, "")
  const specifier = Match.value(folder).pipe(
    Match.when(
      (value: string) => value.startsWith("src/"),
      (value) => `@/${value.slice("src/".length)}/${module}`
    ),
    Match.orElse((value) => `${value}/${module}`)
  )
  return `import { ${names.join(", ")} } from "${specifier}"`
}

export const getPlatformPackages = ({ platform }: GetPlatformPackagesInput): ReadonlyArray<string> =>
  platformPackages[platform]

export const getPlatformDir = ({ dir, platform, platforms }: GetPlatformDirInput): string =>
  Match.value(platforms.length > 1 && platform !== "web").pipe(
    Match.when(true, () => `${dir.replace(/\/+$/, "")}/${platform}`),
    Match.orElse(() => dir)
  )

export const getLoomPath = ({ path }: GetLoomPathInput): string => path.replace(/\.component\.ts$/, ".loom.ts")
