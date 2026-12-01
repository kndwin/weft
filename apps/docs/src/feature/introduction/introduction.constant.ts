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

export const heroCode = `// badge.component.recipe.ts: the look, as typed data that knows no engine
import * as Kit from "@weft/design-system/Kit"
import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Variant from "@weft/design-system/Variant"
import { Schema } from "effect"
import * as Tokens from "./tokens.ts"

export const BadgeParts = Kit.makeSingle("Badge", { active: "[data-active]" })

export const BadgeBaseRecipe = Recipe.make(BadgeParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      paddingInline: Tokens.Spacing({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      states: { active: { color: Tokens.Accent({ value: 11 }) } }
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
})

// badge.component.recipe.web.ts: what only the web does, compiled to static CSS
import * as Recipe from "@weft/design-system/Recipe"
import * as Web from "@weft/engine-html-css/Web"
import { BadgeBaseRecipe } from "./badge.component.recipe.ts"
import * as Tokens from "./tokens.ts"

export const BadgeWebRecipe = Recipe.makeOverride(BadgeBaseRecipe, Web.Target)({
  base: {
    root: {
      borderRadius: Tokens.Radius.Full,
      cursor: Web.Cursor.Default
    }
  }
})

// badge.ts: the component, typed by the recipe's variants
import * as Element from "@weft/engine-html-css/Element"
import { BadgeWebRecipe } from "./badge.component.recipe.web.ts"

export const Badge = Element.make(BadgeWebRecipe)

// app.component.ts: use it in an @effect/ui view
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HStack } from "@/components/ui/stack"
import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"

const Msg = UiSchema.TaggedEnum({ Read: {} })

export const App = Html.component({
  name: "App",
  model: Schema.Number,
  message: Msg
}).make({
  init: () => 3,
  update: { Read: () => 0 },
  view: (h, unread) =>
    HStack(h.div, { gap: "2", align: "center" }).children(
      Badge(h.span, { tone: "accent" }).children(\`\${unread} unread\`),
      Button(h, { tone: "ghost", onPress: Msg.Read(), children: "Mark all read" })
    )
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
