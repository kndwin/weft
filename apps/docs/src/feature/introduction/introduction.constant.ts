import { EntriesBlockSchema, type ContentSection } from "../../platform/content/block.schema.ts"
import type { HeroCard } from "./introduction.schema.ts"

export const heroTitle = "Weft"

export const heroTagline = "A themeable design system for Effect UI."

export const heroText =
  "Copy the components into your app and own the source. Each one's look is a recipe of typed values that knows no engine: it compiles to static CSS on the web, and renders the same in a terminal and on a phone."

export const heroCards: ReadonlyArray<HeroCard> = [
  {
    label: "weft add",
    title: "A component",
    text: "ui-kit's behaviour, focus and ARIA, with a look on top. It's copied into your app as source, like shadcn, so you can change anything."
  },
  {
    label: "Recipe.make",
    title: "A recipe",
    text: "A component's look as typed data, written against the token contract. A raw colour or a CSS string is a type error."
  },
  {
    label: "Theme.make",
    title: "A theme",
    text: "Fills the token contract in: colour scales, fonts, radii, spacing. Swap it and every component follows, on every platform."
  }
]

export const heroCodeTitle = "badge.component.recipe.ts"

export const heroCode = `import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Variant from "@weft/design-system/Variant"
import { Schema } from "effect"
import { BadgeParts } from "./badge.parts.constant.ts"
import * as Tokens from "./tokens.ts"

export const BadgeBaseRecipe = Recipe.make(BadgeParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      paddingInline: Tokens.Spacing({ value: 2 }),
      borderRadius: Tokens.Radius.Control,
      background: Tokens.Gray({ value: 3 }),
      color: Tokens.Gray({ value: 12 })
    }
  },
  variants: {
    tone: Variant.make(
      Schema.Literals(["plain", "accent"]),
      {
        plain: {},
        accent: {
          root: {
            background: Tokens.Accent({ value: 9 }),
            color: Tokens.Accent.Contrast
          }
        }
      },
      { default: "plain" }
    )
  }
})`

export const introductionSections: ReadonlyArray<ContentSection> = [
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
