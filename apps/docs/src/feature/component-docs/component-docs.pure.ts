import { Match } from "effect"
import { CodeBlockSchema, type ContentSection, TextBlockSchema } from "../../platform/content/block.schema.ts"
import { mapSourceToRecipe } from "../../platform/example/example.pure.map.ts"
import type { GetInstallationSectionInput } from "./component-docs.schema.ts"

export const getInstallationSection = ({ page }: GetInstallationSectionInput): ContentSection => ({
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
