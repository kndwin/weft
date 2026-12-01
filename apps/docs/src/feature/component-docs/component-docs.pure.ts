import { Match, Option } from "effect"
import { CodeBlockSchema, type ContentSection, TextBlockSchema } from "../../platform/content/block.schema.ts"
import { mapSourceToRecipe } from "../../platform/example/example.pure.map.ts"
import type { GetInstallationSectionInput, GetLoomSectionInput } from "./component-docs.schema.ts"
import { getInstallation, getReactInstallation } from "./installation.pure.ts"
import { mapPathToRecipeFile, mapSourcesToRenames, mapSourceToRecipeSource } from "@weft/cli/RecipeMap"
import type { Page } from "../../platform/content/content.schema.ts"
import type { Platform } from "../../platform/platforms/platforms.schema.ts"
import type { GetInstallationInput } from "./installation.schema.ts"

const getWebSection = (page: GetInstallationSectionInput["page"], recipes: boolean): ContentSection => ({
  heading: "Installation",
  blocks: [
    TextBlockSchema.make({
      text: "Copies it, its recipe and everything they import into src/components/ui."
    }),
    CodeBlockSchema.make({ code: `pnpm weft add ${page.id}`, language: "shell" }),
    ...Match.value(
      Match.value(recipes).pipe(
        Match.when(true, () => page.recipe),
        Match.orElse(() => undefined)
      )
    ).pipe(
      Match.when(undefined, () => []),
      Match.orElse((recipe) => [
        TextBlockSchema.make({
          text: "The recipe: portable styles against the token contract."
        }),
        CodeBlockSchema.make({
          code: mapSourceToRecipe({ source: recipe }),
          title: `src/components/ui/${page.recipeFile?.split("/").at(-1) ?? ""}`,
          lineNumbers: true,
          collapsible: true
        })
      ])
    ),
    ...Match.value(
      Match.value(recipes).pipe(
        Match.when(true, () => page.webRecipe),
        Match.orElse(() => undefined)
      )
    ).pipe(
      Match.when(undefined, () => []),
      Match.orElse((webRecipe) => [
        TextBlockSchema.make({
          text: "The web override: what only a browser can do."
        }),
        CodeBlockSchema.make({
          code: mapSourceToRecipe({ source: webRecipe }),
          title: `src/components/ui/${page.webRecipeFile?.split("/").at(-1) ?? ""}`,
          lineNumbers: true,
          collapsible: true
        })
      ])
    )
  ]
})

const getPlatformSection = (input: GetInstallationInput): ContentSection => ({
  heading: "Installation",
  blocks: Option.match(getInstallation(input), {
    onNone: () => [TextBlockSchema.make({ text: "Not available on this platform yet." })],
    onSome: (installation) => [
      TextBlockSchema.make({
        text: `Needs ${installation.packages.join(", ")}.`
      }),
      CodeBlockSchema.make({ code: installation.command, language: "shell" }),
      CodeBlockSchema.make({ code: installation.usage, title: "src/main.ts", lineNumbers: true })
    ]
  })
})

const getCopiedFile = ({ file, source }: { readonly file: string; readonly source: string }) => {
  const path = file.replace(/^packages\/components\//, "")
  return {
    title: `src/components/ui/${mapPathToRecipeFile({ path })}`,
    code: mapSourceToRecipeSource({ path, source, renames: mapSourcesToRenames({ sources: { [path]: source } }) })
  }
}

const getReactSource = (page: Page, platform: Platform) =>
  Match.value(platform).pipe(
    Match.when("web", () => page.react),
    Match.when("terminal", () => page.reactTui),
    Match.orElse(() => page.reactNative)
  )

const getReactSection = (page: Page, platform: Platform, specimen: Readonly<Record<string, unknown>>): ContentSection =>
  Option.match(Option.fromNullishOr(getReactSource(page, platform)), {
    onNone: () => ({
      heading: "Installation",
      blocks: [TextBlockSchema.make({ text: "No React version on this platform yet." })]
    }),
    onSome: (react) => {
      const installation = getReactInstallation({ id: page.id, platform, specimen })
      const copied = getCopiedFile(react)
      return {
        heading: "Installation",
        blocks: [
          TextBlockSchema.make({
            text: `Copies the React version, its recipe and everything they import into src/components/ui. Needs ${installation.packages.join(", ")}.`
          }),
          CodeBlockSchema.make({ code: installation.command, language: "shell" }),
          CodeBlockSchema.make({ code: installation.usage, title: "src/main.tsx", lineNumbers: true }),
          CodeBlockSchema.make({ code: copied.code, title: copied.title, lineNumbers: true, collapsible: true })
        ]
      }
    }
  })

export const getInstallationSection = ({
  page,
  platform = "web",
  target,
  recipes = true,
  renderer = "effect-ui"
}: GetInstallationSectionInput): ContentSection =>
  Match.value(renderer).pipe(
    Match.when("react", () => getReactSection(page, platform, target?.specimen ?? {})),
    Match.orElse(() =>
      Match.value(platform).pipe(
        Match.when("web", () => getWebSection(page, recipes)),
        Match.orElse((other) => getPlatformSection({ id: page.id, platform: other, ...(target && { target }) }))
      )
    )
  )

const getLoomTitle = (source: string, fallback: string) => /title:\s*"([^"]+)"/.exec(source)?.[1] ?? fallback

const getLoomFile = (page: Page, renderer: "effect-ui" | "react") =>
  Match.value(renderer).pipe(
    Match.when("react", () =>
      Option.getOrUndefined(
        Option.map(Option.fromNullishOr(page.reactLoom), (loom) => ({ ...getCopiedFile(loom), react: true }))
      )
    ),
    Match.orElse(() =>
      Option.getOrUndefined(
        Option.map(Option.fromNullishOr(page.loom), (loom) => ({
          code: loom,
          title: `src/components/ui/${page.loomFile?.split("/").at(-1) ?? ""}`,
          react: false
        }))
      )
    )
  )

export const getLoomSection = ({ page, renderer = "effect-ui" }: GetLoomSectionInput): ReadonlyArray<ContentSection> =>
  Match.value(getLoomFile(page, renderer)).pipe(
    Match.when(undefined, () => []),
    Match.orElse((loom) => [
      {
        heading: "Loom",
        blocks: [
          TextBlockSchema.make({
            text: "weft add also copies the component's loom file: a playground and scenarios for it in Loom. Run pnpm dev and open it at this address, or pass --no-loom to skip it."
          }),
          CodeBlockSchema.make({
            code: `/__weft/loom?story=${encodeURIComponent(getLoomTitle(loom.code, page.title))}${Match.value(
              loom.react
            ).pipe(
              Match.when(true, () => "&renderer=react"),
              Match.orElse(() => "")
            )}`,
            language: "plain"
          }),
          CodeBlockSchema.make({
            code: loom.code,
            title: loom.title,
            lineNumbers: true,
            collapsible: true
          })
        ]
      }
    ])
  )
