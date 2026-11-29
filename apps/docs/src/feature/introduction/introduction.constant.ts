import { EntriesBlockSchema, type ContentSection, TextBlockSchema } from "../../platform/content/block.schema.ts"

export const introductionSections: ReadonlyArray<ContentSection> = [
  {
    heading: "Why Weft",
    blocks: [
      TextBlockSchema.make({
        text: "ui-kit handles behaviour, focus and ARIA. Weft adds the look: typed recipes written against a token contract. They compile to static CSS on the web and resolve at runtime in a terminal or on a phone. You own the source, like shadcn."
      })
    ]
  },
  {
    heading: "What's inside",
    blocks: [
      EntriesBlockSchema.make({
        entries: [
          {
            title: "49 components",
            text: "Every ui-kit component with something to style, plus layout primitives and Text.",
            mono: false
          },
          {
            title: "4 platforms",
            text: "Web, Terminal, iOS and Android, from one recipe.",
            mono: false
          },
          {
            title: "10 templates",
            text: "Whole pages built from the components: dashboards, forms, inboxes, boards.",
            mono: false
          },
          {
            title: "2 themes",
            text: "shadcn and astryx, light and dark, and a Theme panel to make your own.",
            mono: false
          }
        ]
      })
    ]
  }
]
