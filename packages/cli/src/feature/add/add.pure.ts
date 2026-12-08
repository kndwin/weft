import { Array, Match, Option, Order } from "effect"
import { mapPathToRecipeFile, mapSourcesToRenames } from "../../platform/recipe/recipe.pure.map.ts"
import { platformPackages, variants } from "./add.constant.ts"
import type {
  GetComponentNamesInput,
  GetComponentPathInput,
  GetImportLineInput,
  GetPlatformDirInput,
  GetPlatformPackagesInput,
  GetLoomPathInput
} from "./add.schema.ts"

const exportedComponent = /export const ([A-Z]\w*)/g

const isComponent = ({ path }: { readonly path: string }) => /\.component\.tsx?$/.test(path)

const mapKeyToName = ({ key }: { readonly key: string }) => key.split("/").at(-1) ?? key

const mapNameToVariant = ({ name }: { readonly name: string }) =>
  Option.getOrElse(
    Option.map(
      Array.findFirst(variants, (variant) => name.endsWith(variant.suffix)),
      (variant) => ({
        renderer: variant.renderer,
        platform: variant.platform,
        base: name.slice(0, -variant.suffix.length)
      })
    ),
    () => ({ renderer: "effect-ui" as const, platform: "web" as const, base: name })
  )

const getVariantEntries = ({ exports, platform, renderer }: GetComponentNamesInput) =>
  Array.filter(
    Array.map(
      Array.filter(Object.entries(exports), ([, path]) => isComponent({ path })),
      ([key, path]) => ({
        key,
        path,
        ...mapNameToVariant({ name: mapKeyToName({ key }) })
      })
    ),
    (entry) => entry.renderer === renderer && entry.platform === platform
  )

export const getComponentNames = ({ exports, platform, renderer }: GetComponentNamesInput): ReadonlyArray<string> =>
  Array.sort(
    Array.map(getVariantEntries({ exports, platform, renderer }), (entry) => entry.base),
    Order.String
  )

export const getComponentPath = ({ exports, name, platform, renderer }: GetComponentPathInput): Option.Option<string> =>
  Option.map(
    Array.findFirst(
      getVariantEntries({ exports, platform, renderer }),
      (entry) => entry.base === mapKeyToName({ key: name }) || entry.key === `./${name}`
    ),
    (entry) => entry.path.replace(/^\.\//, "")
  )

export const getImportLine = ({ dir, path, source }: GetImportLineInput): string => {
  const renames = mapSourcesToRenames({ sources: { [path]: source } })
  const names = Array.map(
    Array.filter(
      Array.map([...source.matchAll(exportedComponent)], (match) => match[1] ?? ""),
      (name) => !name.endsWith("Recipe") && !name.endsWith("Def")
    ),
    (name) => renames[name] ?? name
  )
  const module = mapPathToRecipeFile({ path }).replace(/\.tsx?$/, "")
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

export const getPlatformPackages = ({ platform, renderer }: GetPlatformPackagesInput): ReadonlyArray<string> =>
  platformPackages[renderer][platform]

export const getPlatformDir = ({ dir, platform, platforms }: GetPlatformDirInput): string =>
  Match.value(platforms.length > 1 && platform !== "web").pipe(
    Match.when(true, () => `${dir.replace(/\/+$/, "")}/${platform}`),
    Match.orElse(() => dir)
  )

export const getLoomPath = ({ path }: GetLoomPathInput): string => path.replace(/\.component\.(tsx?)$/, ".loom.$1")
