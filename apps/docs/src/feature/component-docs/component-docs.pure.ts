import { Match, Option } from "effect"
import { CodeBlockSchema, type ContentSection, TextBlockSchema } from "../../platform/content/block.schema.ts"
import { mapSourceToRecipe } from "../../platform/example/example.pure.map.ts"
import type { GetInstallationSectionInput, GetLoomSectionInput } from "./component-docs.schema.ts"
import { getInstallation } from "./installation.pure.ts"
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

export const getInstallationSection = ({
  page,
  platform = "web",
  target,
  recipes = true
}: GetInstallationSectionInput): ContentSection =>
  Match.value(platform).pipe(
    Match.when("web", () => getWebSection(page, recipes)),
    Match.orElse((other) => getPlatformSection({ id: page.id, platform: other, ...(target && { target }) }))
  )

const getLoomTitle = (source: string, fallback: string) => /title:\s*"([^"]+)"/.exec(source)?.[1] ?? fallback

export const getLoomSection = ({ page }: GetLoomSectionInput): ReadonlyArray<ContentSection> =>
  Match.value(page.loom).pipe(
    Match.when(undefined, () => []),
    Match.orElse((loom) => [
      {
        heading: "Loom",
        blocks: [
          TextBlockSchema.make({
            text: "weft add also copies the component's loom file: a playground and scenarios for it in Loom. Run pnpm dev and open it at this address, or pass --no-loom to skip it."
          }),
          CodeBlockSchema.make({
            code: `/__weft/loom?story=${encodeURIComponent(getLoomTitle(loom, page.title))}`,
            language: "plain"
          }),
          CodeBlockSchema.make({
            code: loom,
            title: `src/components/ui/${page.loomFile?.split("/").at(-1) ?? ""}`,
            lineNumbers: true,
            collapsible: true
          })
        ]
      }
    ])
  )
