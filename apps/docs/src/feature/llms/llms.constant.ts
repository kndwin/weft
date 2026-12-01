import { CodeBlockSchema, type ContentSection, TextBlockSchema } from "../../platform/content/block.schema.ts"
import { siteUrl } from "../../platform/content/site.constant.ts"

export const llmsSections: ReadonlyArray<ContentSection> = [
  {
    heading: "Every page as Markdown",
    blocks: [
      TextBlockSchema.make({
        text: "Add .md to any page address, or press Copy page. The introduction is /index.md."
      }),
      CodeBlockSchema.make({
        code: [`${siteUrl}/index.md`, `${siteUrl}/guide/get-started.md`, `${siteUrl}/components/button.md`].join("\n"),
        language: "plain"
      }),
      TextBlockSchema.make({
        text: "Component pages include every example and the recipe."
      })
    ]
  },
  {
    heading: "llms.txt",
    blocks: [
      TextBlockSchema.make({
        text: "llms.txt lists every page with a summary and a link (llmstxt.org). llms-full.txt is the whole site in one file."
      }),
      CodeBlockSchema.make({ code: [`${siteUrl}/llms.txt`, `${siteUrl}/llms-full.txt`].join("\n"), language: "plain" })
    ]
  },
  {
    heading: "Using it with an agent",
    blocks: [
      TextBlockSchema.make({
        text: "Point your agent at llms-full.txt, or paste one component's page. Let weft add copy the components in, so the agent edits your copies."
      }),
      CodeBlockSchema.make({
        code: `Read ${siteUrl}/llms-full.txt, then build a settings page with Weft components.`,
        language: "plain"
      })
    ]
  }
]
