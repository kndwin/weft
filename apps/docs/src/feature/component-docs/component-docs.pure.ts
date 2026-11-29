import { Match, Option } from "effect"
import { CodeBlockSchema, type ContentSection, TextBlockSchema } from "../../platform/content/block.schema.ts"
import { mapSourceToRecipe } from "../../platform/example/example.pure.map.ts"
import type { GetInstallationSectionInput } from "./component-docs.schema.ts"
import { getInstallation } from "./installation.pure.ts"
import type { GetInstallationInput } from "./installation.schema.ts"

const getWebSection = (page: GetInstallationSectionInput["page"]): ContentSection => ({
  heading: "Installation",
  blocks: [
    TextBlockSchema.make({
      text: "Copy it into your app. weft add brings the component, its recipe and parts, and everything they import, then points the imports at your copies."
    }),
    CodeBlockSchema.make({ code: `pnpm weft add ${page.id}`, language: "shell" }),
    ...Match.value(page.recipe).pipe(
      Match.when(undefined, () => []),
      Match.orElse((recipe) => [
        TextBlockSchema.make({
          text: "The component's look is its recipe: portable styles that only reference the token contract. Once it's in your app, edit it like any other file."
        }),
        CodeBlockSchema.make({
          code: mapSourceToRecipe({ source: recipe }),
          title: `src/components/ui/${page.recipeFile?.split("/").at(-1) ?? ""}`,
          lineNumbers: true,
          collapsible: true
        })
      ])
    ),
    ...Match.value(page.webRecipe).pipe(
      Match.when(undefined, () => []),
      Match.orElse((webRecipe) => [
        TextBlockSchema.make({
          text: "What only a browser can do, such as cursors, transitions, radii and CSS calc(), is in its web override, which the web engine merges into the recipe."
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
    onNone: () => [TextBlockSchema.make({ text: "Web only. Switch to Web to install it." })],
    onSome: (installation) => [
      TextBlockSchema.make({
        text: `weft add copies this version in, with its recipe and override. It needs ${installation.packages.join(", ")}.`
      }),
      CodeBlockSchema.make({ code: installation.command, language: "shell" }),
      CodeBlockSchema.make({ code: installation.usage, title: "src/main.ts", lineNumbers: true })
    ]
  })
})

export const getInstallationSection = ({
  page,
  platform = "web",
  target
}: GetInstallationSectionInput): ContentSection =>
  Match.value(platform).pipe(
    Match.when("web", () => getWebSection(page)),
    Match.orElse((other) => getPlatformSection({ id: page.id, platform: other, ...(target && { target }) }))
  )
