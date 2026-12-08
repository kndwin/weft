import { Match, Option } from "effect"
import { CodeBlockSchema, type ContentSection, TextBlockSchema } from "../../platform/content/block.schema.ts"
import { mapSourceToRecipe } from "../../platform/example/example.pure.map.ts"
import type {
  GetInstallationSectionInput,
  GetLoomEmbedInput,
  LoomEmbed,
  GetLoomSectionInput,
  GetReactSectionInput,
  SourceFile
} from "./component-docs.schema.ts"
import { getInstallation, getReactInstallation } from "./installation.pure.ts"
import { mapPathToRecipeFile, mapSourcesToRenames, mapSourceToRecipeSource } from "@weft/cli/recipe-map"
import type { Page } from "../../platform/content/content.schema.ts"
import type { Platform } from "../../platform/platforms/platforms.schema.ts"
import type { GetInstallationInput } from "./installation.schema.ts"

const getWebSection = ({
  page,
  recipes
}: {
  readonly page: GetInstallationSectionInput["page"]
  readonly recipes: boolean
}): ContentSection => ({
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

const getPlatformSection = ({ input }: { readonly input: GetInstallationInput }): ContentSection => ({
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

const mapFileToPath = ({ file }: { readonly file: string }) => file.replace(/^packages\/components\//, "")

const getCopiedFile = ({
  file,
  source,
  related = []
}: SourceFile & { readonly related?: ReadonlyArray<SourceFile> }) => {
  const path = mapFileToPath({ file })
  const sources = Object.fromEntries(
    [...related, { file, source }].map((f) => [mapFileToPath({ file: f.file }), f.source])
  )
  return {
    title: `src/components/ui/${mapPathToRecipeFile({ path })}`,
    code: mapSourceToRecipeSource({ path, source, renames: mapSourcesToRenames({ sources }) })
  }
}

const getReactSource = ({ page, platform }: { readonly page: Page; readonly platform: Platform }) =>
  Match.value(platform).pipe(
    Match.when("web", () => page.react),
    Match.when("terminal", () => page.reactTui),
    Match.orElse(() => page.reactNative)
  )

const getLoomTitle = ({ source, fallback }: { readonly source: string; readonly fallback: string }) =>
  /title:\s*"([^"]+)"/.exec(source)?.[1] ?? fallback

const getReactLoomSection = ({ page }: { readonly page: Page }): ReadonlyArray<ContentSection> =>
  Option.match(Option.fromNullishOr(page.reactLoom), {
    onNone: () => [],
    onSome: (loom) => {
      const copied = getCopiedFile({
        file: loom.file,
        source: loom.source,
        related: Option.toArray(Option.fromNullishOr(page.react))
      })
      return [
        {
          heading: "Loom",
          blocks: [
            CodeBlockSchema.make({ code: copied.code, title: copied.title, lineNumbers: true, collapsible: true })
          ]
        }
      ]
    }
  })

export const getReactSections = ({
  page,
  platform = "web",
  specimen = {},
  recipes = [],
  usage
}: GetReactSectionInput): ReadonlyArray<ContentSection> =>
  Option.match(Option.fromNullishOr(getReactSource({ page, platform })), {
    onNone: () => [
      {
        heading: "Installation",
        blocks: [TextBlockSchema.make({ text: "No React version on this platform yet." })]
      }
    ],
    onSome: (react) => {
      const installation = getReactInstallation({ id: page.id, platform, specimen })
      const copied = getCopiedFile({ file: react.file, source: react.source })
      const usages = Match.value(platform).pipe(
        Match.when("web", () => Option.toArray(Option.fromNullishOr(usage))),
        Match.orElse(() => [])
      )
      return [
        ...usages.map((code): ContentSection => ({
          heading: "Usage",
          blocks: [CodeBlockSchema.make({ code, title: "src/app.tsx", lineNumbers: true })]
        })),
        {
          heading: "Installation",
          blocks: [
            TextBlockSchema.make({
              text: `Copies the React version, its recipe and everything they import into src/components/ui. Needs ${installation.packages.join(", ")}. Set renderer: "react" in weft.config.ts to make it the default.`
            }),
            CodeBlockSchema.make({ code: installation.command, language: "shell" }),
            CodeBlockSchema.make({
              code: copied.code,
              title: copied.title,
              lineNumbers: true,
              collapsible: true,
              ...Match.value(recipes.length).pipe(
                Match.when(0, () => ({})),
                Match.orElse(() => ({
                  files: [{ name: copied.title.split("/").at(-1) ?? copied.title, code: copied.code }, ...recipes]
                }))
              )
            })
          ]
        },
        ...Match.value(platform).pipe(
          Match.when("web", () => getReactLoomSection({ page })),
          Match.orElse(() => [
            {
              heading: "Usage",
              blocks: [CodeBlockSchema.make({ code: installation.usage, title: "src/main.tsx", lineNumbers: true })]
            }
          ])
        )
      ]
    }
  })

const getReactHintSection = ({
  page,
  platform,
  section
}: {
  readonly page: Page
  readonly platform: Platform
  readonly section: ContentSection
}): ContentSection =>
  Match.value(getReactSource({ page, platform })).pipe(
    Match.when(undefined, () => section),
    Match.orElse(() => ({
      ...section,
      blocks: [
        ...section.blocks,
        TextBlockSchema.make({ text: "Using React? Pick React under Renderer in the top bar for the React version." })
      ]
    }))
  )

export const getInstallationSection = ({
  page,
  platform = "web",
  target,
  recipes = true
}: GetInstallationSectionInput): ContentSection =>
  getReactHintSection({
    page,
    platform,
    section: Match.value(platform).pipe(
      Match.when("web", () => getWebSection({ page, recipes })),
      Match.orElse((other) =>
        getPlatformSection({ input: { id: page.id, platform: other, ...(target && { target }) } })
      )
    )
  })

export const getLoomSection = ({ page }: GetLoomSectionInput): ReadonlyArray<ContentSection> =>
  Match.value(page.loom).pipe(
    Match.when(undefined, () => []),
    Match.orElse((loom) => [
      {
        heading: "Loom",
        blocks: [
          CodeBlockSchema.make({
            ...getCopiedFile({ file: page.loomFile ?? "", source: loom }),
            lineNumbers: true,
            collapsible: true
          })
        ]
      }
    ])
  )

const getScenarioNames = ({ source }: { readonly source: string }): ReadonlyArray<string> =>
  [
    ...source.slice(Math.max(0, source.indexOf("\n  scenarios:"))).matchAll(/^ {4}(?:"([^"]+)"|([A-Za-z_$][\w$]*)):/gm)
  ].map((match) => match[1] ?? match[2] ?? "")

export const getLoomEmbed = ({ page, renderer }: GetLoomEmbedInput): Option.Option<LoomEmbed> =>
  Option.map(
    Option.fromNullishOr(
      Match.value(renderer).pipe(
        Match.when("react", () => page.reactLoom?.source),
        Match.orElse(() => page.loom)
      )
    ),
    (source) => ({ title: getLoomTitle({ source, fallback: page.title }), scenarios: getScenarioNames({ source }) })
  )
