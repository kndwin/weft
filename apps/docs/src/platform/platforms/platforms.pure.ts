import { Match, Schema } from "effect"
import {
  type ChildSpecimen,
  ChildSpecimenSchema,
  type GetChildSpecimensInput,
  type GetRecipeFilesInput,
  type GetTerminalVarsInput,
  type RecipeFile
} from "./platforms.schema.ts"

const isChildSpecimen = Schema.is(ChildSpecimenSchema)

export const getTerminalVars = ({ vars, cells }: GetTerminalVarsInput) => ({ ...vars, ...cells })

const suffixes = { web: ".web", terminal: ".tui", ios: ".native", android: ".native" } as const

export const getRecipeFiles = ({ recipe, platform, sources }: GetRecipeFilesInput): ReadonlyArray<RecipeFile> => {
  const find = (suffix: string) =>
    Object.entries(sources)
      .filter(([path]) => path.endsWith(`/${recipe}.component.recipe${suffix}.ts`))
      .map(([path, code]) => ({ name: path.slice(path.lastIndexOf("/") + 1), code }))
  return [
    ...Match.value(platform).pipe(
      Match.when(undefined, () => []),
      Match.orElse((p) => find(suffixes[p]))
    ),
    ...find("")
  ]
}

export const getChildSpecimens = ({ specimen }: GetChildSpecimensInput): ReadonlyArray<ChildSpecimen> =>
  [specimen["children"] ?? []].flat().filter(isChildSpecimen)
